#!/usr/bin/env bun
/**
 * Builds offline Bible text (World English Bible) and OpenBible.info geocoding
 * JSON assets into `public/data/`.
 *
 * Run via: `bun scripts/build-bible-data.mjs`
 */

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BIBLE_BOOKS, BIBLE_BOOK_BY_OSIS } from '../src/data/bibleBooks.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const BIBLE_OUT_DIR = path.join(ROOT_DIR, 'public', 'data', 'bible');
const GEO_OUT_DIR = path.join(ROOT_DIR, 'public', 'data', 'geo');
const GEO_BY_BOOK_OUT_DIR = path.join(GEO_OUT_DIR, 'by-book');

const WEB_BASE_URL =
  'https://raw.githubusercontent.com/TehShrike/world-english-bible/master/json';
const OPENBIBLE_ANCIENT_URL =
  'https://raw.githubusercontent.com/openbibleinfo/Bible-Geocoding-Data/main/data/ancient.jsonl';

const CONCURRENCY = 6;
const TRANSLATION_LABEL = 'World English Bible (WEB)';

/**
 * Fetch text with simple retry and exponential backoff.
 */
async function fetchText(url, retries = 3) {
  let lastError;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} ${res.statusText} for ${url}`);
      }
      return await res.text();
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
      }
    }
  }
  throw lastError;
}

/**
 * Run async worker over items with bounded concurrency.
 */
async function mapWithConcurrency(items, limit, worker) {
  const results = new Array(items.length);
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < items.length) {
      const current = nextIndex++;
      results[current] = await worker(items[current], current);
    }
  }

  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    () => runWorker(),
  );
  await Promise.all(workers);
  return results;
}

/**
 * TehShrike world-english-bible JSON filenames match bookId without hyphens
 * (e.g., "1-samuel" -> "1samuel", "song-of-solomon" -> "songofsolomon").
 */
function getWebSlug(bookId) {
  return bookId.replace(/-/g, '');
}

/**
 * Combine multiple text chunks belonging to a single verse cleanly while
 * normalizing whitespace without accidentally gluing words together.
 */
function joinVerseChunks(chunks) {
  let combined = '';
  for (const raw of chunks) {
    if (!raw) continue;
    if (combined.length === 0) {
      combined = raw;
      continue;
    }
    const prevEndsSpace = /\s$/.test(combined);
    const nextStartsSpace = /^\s/.test(raw);
    const prevEndsOpen = /[“‘(\[]$/.test(combined);
    const nextStartsPunct = /^[,.;:!?)'”’\]]/.test(raw);
    if (!prevEndsSpace && !nextStartsSpace && !prevEndsOpen && !nextStartsPunct) {
      combined += ' ' + raw;
    } else {
      combined += raw;
    }
  }
  return combined.replace(/\s+/g, ' ').trim();
}

/**
 * Parse a TehShrike WEB JSON array into a BibleBookContent object.
 */
function parseWebBook(book, items) {
  /** @type {Map<number, Map<number, { chunks: string[], paragraphStart: boolean }>>} */
  const chapterMap = new Map();
  const seenTypes = new Set();
  let pendingParagraphStart = false;

  for (const item of items) {
    seenTypes.add(item.type);

    if (item.type === 'paragraph start' || item.type === 'stanza start') {
      pendingParagraphStart = true;
      continue;
    }

    if (item.type !== 'paragraph text' && item.type !== 'line text') {
      continue;
    }

    const chNum = Number(item.chapterNumber);
    const vNum = Number(item.verseNumber);
    if (!Number.isInteger(chNum) || chNum <= 0 || !Number.isInteger(vNum) || vNum <= 0) {
      continue;
    }

    let versesInChapter = chapterMap.get(chNum);
    if (!versesInChapter) {
      versesInChapter = new Map();
      chapterMap.set(chNum, versesInChapter);
    }

    let verseEntry = versesInChapter.get(vNum);
    if (!verseEntry) {
      verseEntry = {
        chunks: [],
        paragraphStart: pendingParagraphStart,
      };
      versesInChapter.set(vNum, verseEntry);
    }
    pendingParagraphStart = false;

    if (typeof item.value === 'string') {
      verseEntry.chunks.push(item.value);
    }
  }

  const sortedChapters = [...chapterMap.keys()].sort((a, b) => a - b);
  /** @type {Record<string, { number: number, verses: Array<{ verse: number, text: string, paragraphStart?: boolean }> }>} */
  const chapters = {};
  let totalVerses = 0;

  for (const chNum of sortedChapters) {
    const versesInChapter = chapterMap.get(chNum);
    const sortedVerses = [...versesInChapter.keys()].sort((a, b) => a - b);
    const verses = [];

    for (const vNum of sortedVerses) {
      const entry = versesInChapter.get(vNum);
      const text = joinVerseChunks(entry.chunks);
      if (!text) continue;
      const verseObj = entry.paragraphStart
        ? { verse: vNum, text, paragraphStart: true }
        : { verse: vNum, text };
      verses.push(verseObj);
      totalVerses++;
    }

    chapters[String(chNum)] = {
      number: chNum,
      verses,
    };
  }

  return {
    content: {
      bookId: book.id,
      name: book.name,
      translation: TRANSLATION_LABEL,
      chapters,
    },
    chapterCount: sortedChapters.length,
    verseCount: totalVerses,
    seenTypes,
  };
}

/**
 * Parse `"lon,lat"` string into `{ lat, lng }` or null if invalid.
 * OpenBible.info encodes coordinates as `"longitude,latitude"`.
 */
function parseLonLat(lonlat) {
  if (typeof lonlat !== 'string') return null;
  const parts = lonlat.split(',');
  if (parts.length !== 2) return null;
  const lng = Number(parts[0].trim());
  const lat = Number(parts[1].trim());
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;
  return {
    lat: Number(lat.toFixed(6)),
    lng: Number(lng.toFixed(6)),
  };
}

function stripMarkup(text) {
  if (typeof text !== 'string') return '';
  return text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

/**
 * Find the highest-scoring identification with a valid numeric lonlat resolution.
 */
function extractBestGeoCandidate(entry) {
  const identifications = Array.isArray(entry.identifications)
    ? [...entry.identifications].sort(
        (a, b) =>
          (b?.score?.time_total ?? -Infinity) -
          (a?.score?.time_total ?? -Infinity),
      )
    : [];

  for (const ident of identifications) {
    const resolutions = Array.isArray(ident.resolutions) ? ident.resolutions : [];
    for (const res of resolutions) {
      const coords = parseLonLat(res?.lonlat);
      if (coords) {
        return { ident, res, coords };
      }
    }
    const directCoords = parseLonLat(ident?.lonlat);
    if (directCoords) {
      return { ident, res: null, coords: directCoords };
    }
  }
  return null;
}

/**
 * Extract the best modern place name for a chosen identification/resolution.
 */
function extractModernName(entry, ident, res) {
  const modernAssocs = entry.modern_associations || {};

  if (res?.modern_basis_id && modernAssocs[res.modern_basis_id]?.name) {
    return modernAssocs[res.modern_basis_id].name;
  }
  if (ident?.id && modernAssocs[ident.id]?.name) {
    return modernAssocs[ident.id].name;
  }

  const assocValues = Object.values(modernAssocs).filter(
    (a) => a && typeof a.name === 'string' && a.name.trim().length > 0,
  );
  if (assocValues.length > 0) {
    assocValues.sort((a, b) => (b.score ?? -Infinity) - (a.score ?? -Infinity));
    return assocValues[0].name;
  }

  const fallback =
    stripMarkup(res?.description) ||
    stripMarkup(ident?.description) ||
    entry.friendly_id ||
    '';
  return fallback;
}

/**
 * Extract up to 8 unique translation aliases ordered by descending frequency.
 */
function extractAliases(translationNameCounts) {
  if (!translationNameCounts || typeof translationNameCounts !== 'object') {
    return [];
  }
  const sorted = Object.entries(translationNameCounts)
    .map(([name, count]) => [name.trim(), Number(count) || 0])
    .filter(([name]) => name.length > 0)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const aliases = [];
  const seenLower = new Set();
  for (const [name] of sorted) {
    const key = name.toLowerCase();
    if (seenLower.has(key)) continue;
    seenLower.add(key);
    aliases.push(name);
    if (aliases.length >= 8) break;
  }
  return aliases;
}

async function buildBibleTexts() {
  console.log(`Fetching and building ${BIBLE_BOOKS.length} World English Bible books...`);
  await mkdir(BIBLE_OUT_DIR, { recursive: true });

  const allSeenTypes = new Set();
  const chapterMismatches = [];

  const summaries = await mapWithConcurrency(
    BIBLE_BOOKS,
    CONCURRENCY,
    async (book) => {
      const slug = getWebSlug(book.id);
      const url = `${WEB_BASE_URL}/${slug}.json`;
      const rawText = await fetchText(url);
      const items = JSON.parse(rawText);

      const { content, chapterCount, verseCount, seenTypes } = parseWebBook(
        book,
        items,
      );
      for (const t of seenTypes) allSeenTypes.add(t);

      if (chapterCount !== book.chapters) {
        chapterMismatches.push({
          bookId: book.id,
          expected: book.chapters,
          actual: chapterCount,
        });
      }

      const outPath = path.join(BIBLE_OUT_DIR, `${book.id}.json`);
      await writeFile(outPath, JSON.stringify(content), 'utf8');

      return {
        bookId: book.id,
        chapterCount,
        verseCount,
      };
    },
  );

  const totalChapters = summaries.reduce((sum, s) => sum + s.chapterCount, 0);
  const totalVerses = summaries.reduce((sum, s) => sum + s.verseCount, 0);

  console.log(
    `Built ${summaries.length} Bible books: ${totalChapters} chapters, ${totalVerses} verses.`,
  );
  console.log(`Encountered WEB item types: ${[...allSeenTypes].sort().join(', ')}`);

  if (chapterMismatches.length > 0) {
    console.warn('WARNING: Chapter count mismatches vs bibleBooks.ts:', chapterMismatches);
  }

  return { summaries, totalChapters, totalVerses, chapterMismatches };
}

async function buildGeoData() {
  console.log('Fetching OpenBible.info ancient.jsonl...');
  await mkdir(GEO_BY_BOOK_OUT_DIR, { recursive: true });

  const rawJsonl = await fetchText(OPENBIBLE_ANCIENT_URL);
  const lines = rawJsonl.split('\n').filter((line) => line.trim().length > 0);

  const parsedEntries = [];
  let skippedNoCoords = 0;

  for (const line of lines) {
    const entry = JSON.parse(line);
    const best = extractBestGeoCandidate(entry);
    if (!best) {
      skippedNoCoords++;
      continue;
    }

    const { ident, res, coords } = best;
    const rawVerses = Array.isArray(entry.verses) ? entry.verses : [];
    const uniqueOsis = [];
    const seenOsis = new Set();
    for (const v of rawVerses) {
      if (typeof v?.osis === 'string' && !seenOsis.has(v.osis)) {
        seenOsis.add(v.osis);
        uniqueOsis.push(v.osis);
      }
    }

    const rawScore = ident?.score?.time_total;
    const score =
      typeof rawScore === 'number' && Number.isFinite(rawScore)
        ? Math.round(rawScore)
        : 500;

    const place = {
      id: entry.id,
      name: entry.friendly_id || entry.id,
      slug: entry.url_slug || entry.id,
      types: Array.isArray(entry.types) ? entry.types : [],
      lat: coords.lat,
      lng: coords.lng,
      modernName: extractModernName(entry, ident, res),
      score,
      aliases: extractAliases(entry.translation_name_counts),
      verseCount: rawVerses.length,
      sampleVerses: uniqueOsis.slice(0, 40),
    };

    parsedEntries.push({ place, osisList: uniqueOsis });
  }

  // Sort by verseCount descending, then score descending, then name ascending
  parsedEntries.sort(
    (a, b) =>
      b.place.verseCount - a.place.verseCount ||
      b.place.score - a.place.score ||
      a.place.name.localeCompare(b.place.name),
  );

  const places = parsedEntries.map((e) => e.place);

  // Initialize per-book verse index for all 66 canonical books
  /** @type {Record<string, Record<string, Record<string, string[]>>>} */
  const byBook = {};
  for (const book of BIBLE_BOOKS) {
    byBook[book.id] = {};
  }

  const unknownOsisBooks = new Set();
  let totalVersePlaceLinks = 0;

  for (const { place, osisList } of parsedEntries) {
    for (const osis of osisList) {
      const parts = osis.split('.');
      if (parts.length !== 3) continue;
      const [osisBook, chStr, vStr] = parts;
      const bookMeta = BIBLE_BOOK_BY_OSIS[osisBook];
      if (!bookMeta) {
        unknownOsisBooks.add(osisBook);
        continue;
      }

      const bookIndex = byBook[bookMeta.id];
      if (!bookIndex[chStr]) {
        bookIndex[chStr] = {};
      }
      if (!bookIndex[chStr][vStr]) {
        bookIndex[chStr][vStr] = [];
      }
      if (!bookIndex[chStr][vStr].includes(place.id)) {
        bookIndex[chStr][vStr].push(place.id);
        totalVersePlaceLinks++;
      }
    }
  }

  if (unknownOsisBooks.size > 0) {
    console.warn('WARNING: Unknown OSIS book codes:', [...unknownOsisBooks]);
  }

  await writeFile(
    path.join(GEO_OUT_DIR, 'places.json'),
    JSON.stringify(places),
    'utf8',
  );

  await Promise.all(
    BIBLE_BOOKS.map((book) =>
      writeFile(
        path.join(GEO_BY_BOOK_OUT_DIR, `${book.id}.json`),
        JSON.stringify(byBook[book.id]),
        'utf8',
      ),
    ),
  );

  console.log(
    `Built geocoding data: ${places.length} places (skipped ${skippedNoCoords} of ${lines.length} without valid coords), ${totalVersePlaceLinks} verse-place links across ${BIBLE_BOOKS.length} book indexes.`,
  );

  return {
    totalLines: lines.length,
    placesCount: places.length,
    skippedNoCoords,
    totalVersePlaceLinks,
    unknownOsisBooks: [...unknownOsisBooks],
  };
}

async function main() {
  const startedAt = Date.now();
  const bibleResult = await buildBibleTexts();
  const geoResult = await buildGeoData();
  const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(2);

  console.log(`\nDone in ${elapsedSec}s.`);
  if (bibleResult.chapterMismatches.length > 0 || geoResult.unknownOsisBooks.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('Build failed:', err);
  process.exit(1);
});
