import fs from 'node:fs';
import path from 'node:path';
import { BIBLE_BOOKS, BIBLE_BOOK_BY_ID } from '../src/data/bibleBooks.ts';
import { CHURCHES, CHURCH_BY_ID } from '../src/data/churches.ts';
import { ARCHAEOLOGICAL_DISCOVERIES, DISCOVERY_BY_ID } from '../src/data/archaeology.ts';
import { BIBLICAL_ROUTES, ROUTE_BY_ID } from '../src/data/routes.ts';
import { BOOK_GEO_CONTEXTS, FEATURED_STUDY_PASSAGES } from '../src/data/bookContexts.ts';
import { DISCOVERY_MEDIA, CHURCH_MEDIA } from '../src/data/mediaCatalog.ts';
import { DISCOVERY_ENRICHMENT } from '../src/data/discoveryEnrichment.ts';
import { CHURCH_ENRICHMENT } from '../src/data/churchEnrichment.ts';
import { buildPlaceCrossReference, buildChapterGeoSummary, parseUserScriptureQuery } from '../src/lib/scriptureGeo.ts';

const ROOT = path.resolve(import.meta.dir, '..');
const errors = [];
const warnings = [];

function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

// 1. Books & Bible JSON files
assert(BIBLE_BOOKS.length === 66, `Expected 66 books, found ${BIBLE_BOOKS.length}`);
const chapterCounts = {};
let totalVerses = 0;
for (const book of BIBLE_BOOKS) {
  const biblePath = path.join(ROOT, 'public/data/bible', `${book.id}.json`);
  const geoPath = path.join(ROOT, 'public/data/geo/by-book', `${book.id}.json`);
  assert(fs.existsSync(biblePath), `Missing Bible JSON: ${biblePath}`);
  assert(fs.existsSync(geoPath), `Missing Geo by-book JSON: ${geoPath}`);
  if (fs.existsSync(biblePath)) {
    const data = JSON.parse(fs.readFileSync(biblePath, 'utf8'));
    const chKeys = Object.keys(data.chapters);
    chapterCounts[book.id] = chKeys.length;
    assert(chKeys.length === book.chapters, `Book ${book.id}: metadata says ${book.chapters} chapters, JSON has ${chKeys.length}`);
    for (const ch of Object.values(data.chapters)) {
      totalVerses += ch.verses.length;
    }
  }
  assert(Boolean(BOOK_GEO_CONTEXTS[book.id]), `Missing BOOK_GEO_CONTEXTS for ${book.id}`);
}

// 2. Churches integrity
assert(CHURCHES.length === 50, `Expected 50 churches, found ${CHURCHES.length}`);
for (const c of CHURCHES) {
  assert(Number.isFinite(c.lat) && c.lat > 20 && c.lat < 50, `Church ${c.id} invalid lat: ${c.lat}`);
  assert(Number.isFinite(c.lng) && c.lng > 5 && c.lng < 55, `Church ${c.id} invalid lng: ${c.lng}`);
  if (c.group === 'seven-churches') {
    assert(Boolean(c.revelationLetter), `Seven Church ${c.id} missing revelationLetter`);
  }
  for (const did of c.discoveryIds) {
    assert(Boolean(DISCOVERY_BY_ID[did]), `Church ${c.id} links unknown discoveryId: ${did}`);
  }
  for (const rid of c.routeIds) {
    assert(Boolean(ROUTE_BY_ID[rid]), `Church ${c.id} links unknown routeId: ${rid}`);
  }
  for (const ref of c.scriptureRefs) {
    const b = BIBLE_BOOK_BY_ID[ref.bookId];
    assert(Boolean(b), `Church ${c.id} scriptureRef invalid bookId: ${ref.bookId}`);
    if (b) {
      assert(ref.chapter >= 1 && ref.chapter <= b.chapters, `Church ${c.id} scriptureRef ${ref.label} invalid chapter ${ref.chapter}/${b.chapters}`);
    }
  }
}

// 3. Archaeological discoveries integrity
assert(ARCHAEOLOGICAL_DISCOVERIES.length === 110, `Expected 110 discoveries, found ${ARCHAEOLOGICAL_DISCOVERIES.length}`);
for (const d of ARCHAEOLOGICAL_DISCOVERIES) {
  assert(Number.isFinite(d.lat) && d.lat > 20 && d.lat < 50, `Discovery ${d.id} invalid lat: ${d.lat}`);
  assert(Number.isFinite(d.lng) && d.lng > 5 && d.lng < 55, `Discovery ${d.id} invalid lng: ${d.lng}`);
  for (const cid of d.churchIds) {
    assert(Boolean(CHURCH_BY_ID[cid]), `Discovery ${d.id} links unknown churchId: ${cid}`);
  }
  for (const ref of d.scriptureRefs) {
    const b = BIBLE_BOOK_BY_ID[ref.bookId];
    assert(Boolean(b), `Discovery ${d.id} scriptureRef invalid bookId: ${ref.bookId}`);
    if (b) {
      assert(ref.chapter >= 1 && ref.chapter <= b.chapters, `Discovery ${d.id} scriptureRef ${ref.label} invalid chapter ${ref.chapter}/${b.chapters}`);
    }
  }
}

// 4. Routes integrity
assert(BIBLICAL_ROUTES.length === 6, `Expected 6 routes, found ${BIBLICAL_ROUTES.length}`);
for (const r of BIBLICAL_ROUTES) {
  assert(r.stops.length >= 2, `Route ${r.id} has fewer than 2 stops`);
  for (const s of r.stops) {
    if (s.churchId) {
      assert(Boolean(CHURCH_BY_ID[s.churchId]), `Route ${r.id} stop ${s.label} invalid churchId: ${s.churchId}`);
    }
  }
}

// 5. Book contexts & featured passages integrity
for (const [bookId, ctx] of Object.entries(BOOK_GEO_CONTEXTS)) {
  const b = BIBLE_BOOK_BY_ID[bookId];
  assert(Boolean(b), `BOOK_GEO_CONTEXTS has unknown bookId: ${bookId}`);
  for (const cid of ctx.primaryChurchIds) {
    assert(Boolean(CHURCH_BY_ID[cid]), `BookContext ${bookId} unknown primaryChurchId: ${cid}`);
  }
  for (const did of ctx.primaryDiscoveryIds) {
    assert(Boolean(DISCOVERY_BY_ID[did]), `BookContext ${bookId} unknown primaryDiscoveryId: ${did}`);
  }
  if (ctx.chapterContexts) {
    for (const [chStr, chCtx] of Object.entries(ctx.chapterContexts)) {
      const chNum = Number(chStr);
      if (b) {
        assert(chNum >= 1 && chNum <= b.chapters, `BookContext ${bookId} invalid chapterContext ${chNum}/${b.chapters}`);
      }
      for (const cid of chCtx.churchIds ?? []) {
        assert(Boolean(CHURCH_BY_ID[cid]), `BookContext ${bookId}:${chNum} unknown churchId: ${cid}`);
      }
      for (const did of chCtx.discoveryIds ?? []) {
        assert(Boolean(DISCOVERY_BY_ID[did]), `BookContext ${bookId}:${chNum} unknown discoveryId: ${did}`);
      }
    }
  }
}

for (const fp of FEATURED_STUDY_PASSAGES) {
  const b = BIBLE_BOOK_BY_ID[fp.bookId];
  assert(Boolean(b), `Featured passage ${fp.id} invalid bookId: ${fp.bookId}`);
  if (b) {
    assert(fp.chapter >= 1 && fp.chapter <= b.chapters, `Featured passage ${fp.id} invalid chapter ${fp.chapter}`);
  }
}

// 6. Geocoded places cross-reference & chapter summary smoke tests
const places = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/data/geo/places.json'), 'utf8'));
const placesById = Object.fromEntries(places.map((p) => [p.id, p]));
const crossRef = buildPlaceCrossReference(places, CHURCHES, ARCHAEOLOGICAL_DISCOVERIES);

const smokeTests = [
  ['revelation', 2],
  ['revelation', 3],
  ['acts', 16],
  ['acts', 18],
  ['acts', 19],
  ['1-corinthians', 13],
  ['ephesians', 2],
  ['romans', 16],
  ['john', 9],
  ['2-kings', 20],
  ['genesis', 11],
];

const smokeSummary = [];
for (const [bookId, chapter] of smokeTests) {
  const geoIdx = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/data/geo/by-book', `${bookId}.json`), 'utf8'));
  const summary = buildChapterGeoSummary({
    bookId,
    chapter,
    bookContext: BOOK_GEO_CONTEXTS[bookId],
    bookGeoIndex: geoIdx,
    placesById,
    churches: CHURCHES,
    discoveries: ARCHAEOLOGICAL_DISCOVERIES,
    crossRef,
  });
  assert(summary.mapPins.length > 0, `Chapter ${bookId} ${chapter} produced 0 mapPins`);
  smokeSummary.push(
    `${bookId} ${chapter}: granularity=${summary.recommendedGranularity}, pins=${summary.mapPins.length}, churches=${summary.linkedChurchIds.length}, discoveries=${summary.linkedDiscoveryIds.length}, trail=${summary.chapterTrail.length}`
  );
}

// 7. Quick query parser check
for (const q of ['Acts 16:12', 'Rev 3:14', '1 Cor 13', '2 Kings 20:20', 'John 9:7']) {
  const parsed = parseUserScriptureQuery(q);
  assert(Boolean(parsed), `Failed to parse query: ${q}`);
}

// 8. Media, Key Facts & External Citations integrity
let totalKeyFacts = 0;
let totalCitations = 0;
for (const d of ARCHAEOLOGICAL_DISCOVERIES) {
  const media = DISCOVERY_MEDIA[d.id];
  assert(Boolean(media), `Missing discovery media: ${d.id}`);
  if (media) {
    const absPath = path.join(ROOT, 'public', media.src.replace(/^\//, ''));
    assert(fs.existsSync(absPath), `Missing discovery image file on disk: ${absPath}`);
    if (fs.existsSync(absPath)) {
      assert(fs.statSync(absPath).size > 8000, `Discovery image suspiciously small: ${absPath}`);
    }
  }
  const enrich = DISCOVERY_ENRICHMENT[d.id];
  assert(Boolean(enrich), `Missing discovery enrichment: ${d.id}`);
  if (enrich) {
    assert(enrich.keyFacts.length >= 4, `Discovery ${d.id} has < 4 keyFacts`);
    assert(enrich.externalSources.length >= 3, `Discovery ${d.id} has < 3 externalSources`);
    totalKeyFacts += enrich.keyFacts.length;
    totalCitations += enrich.externalSources.length;
    for (const s of enrich.externalSources) {
      assert(/^https?:\/\//.test(s.url), `Invalid citation URL in discovery ${d.id}: ${s.url}`);
    }
  }
}

for (const c of CHURCHES) {
  const media = CHURCH_MEDIA[c.id];
  assert(Boolean(media), `Missing church media: ${c.id}`);
  if (media) {
    const absPath = path.join(ROOT, 'public', media.src.replace(/^\//, ''));
    assert(fs.existsSync(absPath), `Missing church image file on disk: ${absPath}`);
    if (fs.existsSync(absPath)) {
      assert(fs.statSync(absPath).size > 8000, `Church image suspiciously small: ${absPath}`);
    }
  }
  const enrich = CHURCH_ENRICHMENT[c.id];
  assert(Boolean(enrich), `Missing church enrichment: ${c.id}`);
  if (enrich) {
    assert(enrich.keyFacts.length >= 4, `Church ${c.id} has < 4 keyFacts`);
    assert(enrich.externalSources.length >= 2, `Church ${c.id} has < 2 externalSources`);
    totalKeyFacts += enrich.keyFacts.length;
    totalCitations += enrich.externalSources.length;
    for (const s of enrich.externalSources) {
      assert(/^https?:\/\//.test(s.url), `Invalid citation URL in church ${c.id}: ${s.url}`);
    }
  }
}

console.log('=== ECCLESIA ATLAS INTEGRITY REPORT ===');
console.log(`Books: ${BIBLE_BOOKS.length} | Verses: ${totalVerses} | Places: ${places.length}`);
console.log(`Churches: ${CHURCHES.length} | Discoveries: ${ARCHAEOLOGICAL_DISCOVERIES.length} | Routes: ${BIBLICAL_ROUTES.length}`);
console.log(`Photos: ${Object.keys(DISCOVERY_MEDIA).length} discoveries + ${Object.keys(CHURCH_MEDIA).length} churches | Key Facts: ${totalKeyFacts} | External Citations: ${totalCitations}`);
console.log(`Cross-ref matched churches: ${Object.keys(crossRef.churchToPlaceIds).length}/${CHURCHES.length}`);
console.log('Smoke tests:');
for (const line of smokeSummary) console.log('  -', line);

if (warnings.length) {
  console.log('\nWarnings:', warnings.length);
  for (const w of warnings) console.log('  WARN:', w);
}

if (errors.length) {
  console.error('\nERRORS:', errors.length);
  for (const e of errors) console.error('  ERR:', e);
  process.exit(1);
}

console.log('\nALL INTEGRITY CHECKS PASSED (0 errors)');
