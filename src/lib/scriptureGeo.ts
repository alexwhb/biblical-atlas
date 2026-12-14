import {
  BIBLE_BOOKS,
  BIBLE_BOOK_BY_ID,
  BIBLE_BOOK_BY_OSIS,
} from '../data/bibleBooks';
import type {
  ActiveScriptureLocation,
  ArchaeologicalDiscovery,
  BibleBookMeta,
  BookGeoContext,
  BookGeoIndex,
  ChapterLocationContext,
  Church,
  GeocodedPlace,
  ScriptureRef,
} from '../types/atlas';

// ============================================================================
// Public Types
// ============================================================================

export interface PlaceCrossReference {
  placeToChurchId: Record<string, string>;
  placeToDiscoveryIds: Record<string, string[]>;
  churchToPlaceIds: Record<string, string[]>;
}

export interface ResolvedVersePlace {
  place: GeocodedPlace;
  churchId?: string;
  discoveryIds: string[];
  matchedAliases: string[];
}

export type VerseTextSegment =
  | { kind: 'text'; text: string }
  | { kind: 'place'; text: string; resolved: ResolvedVersePlace };

export interface SegmentedVerseResult {
  segments: VerseTextSegment[];
  matchedPlaces: ResolvedVersePlace[];
  unmatchedPlaces: ResolvedVersePlace[];
}

export interface ChapterPlaceMention {
  place: GeocodedPlace;
  verses: number[];
  firstVerse: number;
  mentionCount: number;
  churchId?: string;
  discoveryIds: string[];
}

export interface ChapterTrailPoint {
  lat: number;
  lng: number;
  label: string;
  verse: number;
  placeId?: string;
  churchId?: string;
}

export type ScriptureMapPinRole =
  | 'verse'
  | 'chapter-setting'
  | 'destination'
  | 'written-from';

export interface ScriptureMapPin {
  id: string;
  name: string;
  modernName?: string;
  lat: number;
  lng: number;
  role: ScriptureMapPinRole;
  verseNumbers?: number[];
  churchId?: string;
  discoveryIds: string[];
  placeId?: string;
  note?: string;
  source?: 'book-context' | 'chapter-context' | 'verse';
  firstVerse?: number;
}

export interface BuildChapterGeoSummaryParams {
  bookId: string;
  chapter: number;
  bookContext?: BookGeoContext | null;
  bookGeoIndex?: BookGeoIndex | null;
  placesById: Record<string, GeocodedPlace>;
  churches: Church[];
  discoveries: ArchaeologicalDiscovery[];
  crossRef: PlaceCrossReference;
}

export interface ChapterGeoSummary {
  bookId: string;
  chapter: number;
  bookContext: BookGeoContext | null;
  chapterContext: ChapterLocationContext | null;
  recommendedGranularity: 'chapter' | 'verse' | 'both';
  chapterPlaces: ChapterPlaceMention[];
  versePlacesMap: Record<number, ResolvedVersePlace[]>;
  chapterTrail: ChapterTrailPoint[];
  linkedChurchIds: string[];
  linkedDiscoveryIds: string[];
  mapPins: ScriptureMapPin[];
}

// ============================================================================
// Constants & Lookups
// ============================================================================

/**
 * Maximum Euclidean coordinate distance in degrees for disambiguating site-level
 * matches (e.g., Antioch in Syria vs. Antioch in Pisidia, Caesarea Maritima vs.
 * Caesarea Philippi, Mesopotamian Babylon vs. symbolic Rome-Babylon).
 */
const SITE_COORD_PROXIMITY_MAX_DEG = 0.45;

/**
 * Extended radius used ONLY when matching a whole Roman province/region polygon
 * centroid (OpenBible `types` includes `'region'` and not `'settlement'`) to a
 * church whose primary name is that exact province (e.g., Galatia, Pontus,
 * Cappadocia, Bithynia).
 */
const REGION_CHURCH_PROXIMITY_MAX_DEG = 3.2;

/**
 * Common English words that also appear as OpenBible place aliases (e.g.,
 * Heliopolis = "On", Thebes = "No", Wilderness of Sin = "Sin", Straight Street
 * = "Straight", Beautiful Gate = "Beautiful"). Requiring an uppercase initial
 * prevents matching everyday lowercase English words inside verses.
 */
const CAPITALIZED_ONLY_HOMOGRAPHS = new Set<string>([
  'on',
  'no',
  'put',
  'sin',
  'ham',
  'ram',
  'ash',
  'nod',
  'cos',
  'straight',
  'beautiful',
  'mount',
  'plain',
]);

const OSIS_LOWER_TO_BOOK: Record<string, BibleBookMeta> = {};
for (let i = 0; i < BIBLE_BOOKS.length; i += 1) {
  const book = BIBLE_BOOKS[i];
  OSIS_LOWER_TO_BOOK[book.osis.toLowerCase()] = book;
}

const BOOK_SYNONYMS: Record<string, string> = {
  // Pentateuch
  ge: 'genesis',
  gn: 'genesis',
  gen: 'genesis',
  ex: 'exodus',
  exo: 'exodus',
  exod: 'exodus',
  le: 'leviticus',
  lv: 'leviticus',
  lev: 'leviticus',
  nu: 'numbers',
  nm: 'numbers',
  nb: 'numbers',
  num: 'numbers',
  dt: 'deuteronomy',
  deu: 'deuteronomy',
  deut: 'deuteronomy',
  // Historical
  jos: 'joshua',
  jsh: 'joshua',
  josh: 'joshua',
  jdg: 'judges',
  jg: 'judges',
  jdgs: 'judges',
  judg: 'judges',
  ru: 'ruth',
  rth: 'ruth',
  '1sa': '1-samuel',
  '1sm': '1-samuel',
  '1sam': '1-samuel',
  '2sa': '2-samuel',
  '2sm': '2-samuel',
  '2sam': '2-samuel',
  '1ki': '1-kings',
  '1kg': '1-kings',
  '1kgs': '1-kings',
  '1king': '1-kings',
  '2ki': '2-kings',
  '2kg': '2-kings',
  '2kgs': '2-kings',
  '2king': '2-kings',
  '1ch': '1-chronicles',
  '1chr': '1-chronicles',
  '1chron': '1-chronicles',
  '2ch': '2-chronicles',
  '2chr': '2-chronicles',
  '2chron': '2-chronicles',
  ezr: 'ezra',
  ne: 'nehemiah',
  neh: 'nehemiah',
  es: 'esther',
  est: 'esther',
  esth: 'esther',
  // Wisdom & Poetry
  jb: 'job',
  ps: 'psalms',
  psa: 'psalms',
  psm: 'psalms',
  pslm: 'psalms',
  psalm: 'psalms',
  pr: 'proverbs',
  pro: 'proverbs',
  prv: 'proverbs',
  prov: 'proverbs',
  ec: 'ecclesiastes',
  ecc: 'ecclesiastes',
  eccl: 'ecclesiastes',
  qoh: 'ecclesiastes',
  sos: 'song-of-solomon',
  ss: 'song-of-solomon',
  cant: 'song-of-solomon',
  canticles: 'song-of-solomon',
  song: 'song-of-solomon',
  songs: 'song-of-solomon',
  songofsongs: 'song-of-solomon',
  songofsolomon: 'song-of-solomon',
  // Major Prophets
  is: 'isaiah',
  isa: 'isaiah',
  je: 'jeremiah',
  jr: 'jeremiah',
  jer: 'jeremiah',
  la: 'lamentations',
  lam: 'lamentations',
  eze: 'ezekiel',
  ezk: 'ezekiel',
  ezek: 'ezekiel',
  da: 'daniel',
  dn: 'daniel',
  dan: 'daniel',
  // Minor Prophets
  ho: 'hosea',
  hos: 'hosea',
  jl: 'joel',
  joe: 'joel',
  am: 'amos',
  amo: 'amos',
  ob: 'obadiah',
  oba: 'obadiah',
  obad: 'obadiah',
  jon: 'jonah',
  jnh: 'jonah',
  mc: 'micah',
  mic: 'micah',
  na: 'nahum',
  nah: 'nahum',
  hb: 'habakkuk',
  hab: 'habakkuk',
  zp: 'zephaniah',
  zep: 'zephaniah',
  zeph: 'zephaniah',
  hg: 'haggai',
  hag: 'haggai',
  zc: 'zechariah',
  zec: 'zechariah',
  zech: 'zechariah',
  ml: 'malachi',
  mal: 'malachi',
  // Gospels & Acts
  mt: 'matthew',
  mat: 'matthew',
  matt: 'matthew',
  mk: 'mark',
  mrk: 'mark',
  mar: 'mark',
  lk: 'luke',
  luk: 'luke',
  jn: 'john',
  jhn: 'john',
  joh: 'john',
  ac: 'acts',
  act: 'acts',
  // Pauline Epistles
  ro: 'romans',
  rm: 'romans',
  rom: 'romans',
  '1co': '1-corinthians',
  '1cor': '1-corinthians',
  '2co': '2-corinthians',
  '2cor': '2-corinthians',
  ga: 'galatians',
  gal: 'galatians',
  eph: 'ephesians',
  ephes: 'ephesians',
  php: 'philippians',
  pp: 'philippians',
  phil: 'philippians',
  co: 'colossians',
  col: 'colossians',
  '1th': '1-thessalonians',
  '1thes': '1-thessalonians',
  '1thess': '1-thessalonians',
  '2th': '2-thessalonians',
  '2thes': '2-thessalonians',
  '2thess': '2-thessalonians',
  '1ti': '1-timothy',
  '1tm': '1-timothy',
  '1tim': '1-timothy',
  '2ti': '2-timothy',
  '2tm': '2-timothy',
  '2tim': '2-timothy',
  ti: 'titus',
  tit: 'titus',
  pm: 'philemon',
  phm: 'philemon',
  phlm: 'philemon',
  philem: 'philemon',
  // General Epistles & Apocalyptic
  he: 'hebrews',
  heb: 'hebrews',
  jm: 'james',
  jam: 'james',
  jas: 'james',
  '1p': '1-peter',
  '1pe': '1-peter',
  '1pt': '1-peter',
  '1pet': '1-peter',
  '2p': '2-peter',
  '2pe': '2-peter',
  '2pt': '2-peter',
  '2pet': '2-peter',
  '1jn': '1-john',
  '1jo': '1-john',
  '1jhn': '1-john',
  '1john': '1-john',
  '2jn': '2-john',
  '2jo': '2-john',
  '2jhn': '2-john',
  '2john': '2-john',
  '3jn': '3-john',
  '3jo': '3-john',
  '3jhn': '3-john',
  '3john': '3-john',
  jd: 'jude',
  jud: 'jude',
  re: 'revelation',
  rv: 'revelation',
  rev: 'revelation',
  revelations: 'revelation',
  apoc: 'revelation',
  apocalypse: 'revelation',
};

const COMPACT_BOOK_INDEX: Record<string, BibleBookMeta> = {};
for (let i = 0; i < BIBLE_BOOKS.length; i += 1) {
  const book = BIBLE_BOOKS[i];
  COMPACT_BOOK_INDEX[compactBookKey(book.id)] = book;
  COMPACT_BOOK_INDEX[compactBookKey(book.name)] = book;
  COMPACT_BOOK_INDEX[compactBookKey(book.abbr)] = book;
  COMPACT_BOOK_INDEX[compactBookKey(book.osis)] = book;
}
for (const key in BOOK_SYNONYMS) {
  if (Object.prototype.hasOwnProperty.call(BOOK_SYNONYMS, key)) {
    const book = BIBLE_BOOK_BY_ID[BOOK_SYNONYMS[key]];
    if (book) {
      COMPACT_BOOK_INDEX[key] = book;
    }
  }
}

const WORD_CHAR_RE = new RegExp('[\\p{L}\\p{N}_]', 'u');

// ============================================================================
// Internal Helpers
// ============================================================================

function compactBookKey(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^(iii|3rd|third)\s+/, '3')
    .replace(/^(ii|2nd|second)\s+/, '2')
    .replace(/^(i|1st|first)\s+/, '1')
    .replace(/[^a-z0-9]/g, '');
}

function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

function coordDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const dLat = lat1 - lat2;
  const dLng = lng1 - lng2;
  return Math.sqrt(dLat * dLat + dLng * dLng);
}

/**
 * Strips OpenBible trailing numeric disambiguators (e.g. `"Antioch 2"` -> `"Antioch"`,
 * `"Babylon 1"` -> `"Babylon"`, `"Ur 1"` -> `"Ur"`).
 */
export function stripPlaceDisambiguator(name: string): string {
  return name.replace(/\s+\d+$/, '').trim();
}

/**
 * Produces a clean, human-readable map/badge label for an OpenBible place,
 * preserving clarity for famous homonyms while stripping raw numeric suffixes.
 */
export function formatPlaceDisplayName(place: GeocodedPlace): string {
  if (place.name === 'Antioch 1') return 'Antioch (Syria)';
  if (place.name === 'Antioch 2') return 'Antioch (Pisidia)';
  if (place.name === 'Babylon 2' || place.name === 'Babylon 3') {
    return 'Babylon (Rome)';
  }
  return stripPlaceDisambiguator(place.name);
}

/**
 * Normalizes a place name/alias for cross-reference matching:
 * - strips Unicode diacritics
 * - removes apostrophes
 * - removes OpenBible trailing disambiguator digits
 * - folds linking prepositions/articles (`of`, `in`, `on`, `at`, `the`) so
 *   `"Antioch of Pisidia"` and `"Antioch in Pisidia"` match identically
 */
function normalizePlaceKey(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, '')
    .replace(/\s+\d+$/, '')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .replace(/\b(?:of|in|on|at|the)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function addNormalizedVariants(target: Set<string>, raw: string): void {
  const full = normalizePlaceKey(raw);
  if (full) {
    target.add(full);
  }
  const parenMatch = raw.match(/^([^(]+)\(([^)]+)\)/);
  if (parenMatch) {
    const before = normalizePlaceKey(parenMatch[1]);
    const inside = normalizePlaceKey(parenMatch[2]);
    if (before) target.add(before);
    if (inside) target.add(inside);
  }
}

function getPlaceMatchKeys(place: GeocodedPlace): {
  primary: string;
  all: Set<string>;
} {
  const primary = normalizePlaceKey(place.name);
  const all = new Set<string>();
  if (primary) all.add(primary);
  for (let i = 0; i < place.aliases.length; i += 1) {
    const aliasKey = normalizePlaceKey(place.aliases[i]);
    if (aliasKey) all.add(aliasKey);
  }
  return { primary, all };
}

function getChurchMatchKeys(church: Church): {
  primaryBase: string;
  all: Set<string>;
} {
  const beforeParen = church.name.replace(/\s*\([^)]*\)\s*/g, ' ');
  const primaryBase = normalizePlaceKey(beforeParen);
  const all = new Set<string>();
  addNormalizedVariants(all, church.name);
  addNormalizedVariants(all, church.modernName);
  for (let i = 0; i < church.geoAliases.length; i += 1) {
    addNormalizedVariants(all, church.geoAliases[i]);
  }
  return { primaryBase, all };
}

function getDiscoveryMatchKeys(discovery: ArchaeologicalDiscovery): Set<string> {
  const all = new Set<string>();
  addNormalizedVariants(all, discovery.siteName);
  for (let i = 0; i < discovery.geoAliases.length; i += 1) {
    addNormalizedVariants(all, discovery.geoAliases[i]);
  }
  return all;
}

function sharesSignificantNameToken(a: string, b: string): boolean {
  const tokensA = normalizePlaceKey(a)
    .split(' ')
    .filter((t) => t.length >= 3);
  const tokensB = new Set(
    normalizePlaceKey(b)
      .split(' ')
      .filter((t) => t.length >= 3),
  );
  for (let i = 0; i < tokensA.length; i += 1) {
    if (tokensB.has(tokensA[i])) return true;
  }
  return false;
}

function escapeRegExp(literal: string): string {
  return literal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildAliasRegExp(alias: string): RegExp {
  // Allow flexible apostrophe forms (' vs ’) and hyphen/space variation
  const escaped = escapeRegExp(alias.trim())
    .replace(/['’]/g, "['’]")
    .replace(/\\-/g, '[-\\s]')
    .replace(/\s+/g, '\\s+');
  return new RegExp(escaped, 'gi');
}

function isWordBoundaryAt(text: string, start: number, end: number): boolean {
  if (start > 0 && WORD_CHAR_RE.test(text[start - 1])) {
    return false;
  }
  if (end < text.length && WORD_CHAR_RE.test(text[end])) {
    return false;
  }
  return true;
}

function resolveBookMeta(bookQuery: string): BibleBookMeta | null {
  const compact = compactBookKey(bookQuery);
  if (!compact) return null;

  const exact = COMPACT_BOOK_INDEX[compact];
  if (exact) return exact;

  // Allow unambiguous prefix match (minimum 3 chars, or 2 chars if starting with a digit like "1c")
  const minPrefixLen = /^[1-3]/.test(compact) ? 3 : 3;
  if (compact.length < minPrefixLen) {
    return null;
  }

  let prefixMatch: BibleBookMeta | null = null;
  for (let i = 0; i < BIBLE_BOOKS.length; i += 1) {
    const book = BIBLE_BOOKS[i];
    const nameKey = compactBookKey(book.name);
    const idKey = compactBookKey(book.id);
    const abbrKey = compactBookKey(book.abbr);
    const osisKey = compactBookKey(book.osis);

    if (
      nameKey.startsWith(compact) ||
      idKey.startsWith(compact) ||
      abbrKey.startsWith(compact) ||
      osisKey.startsWith(compact)
    ) {
      if (!prefixMatch) {
        prefixMatch = book;
      } else {
        // Prefer the shorter canonical match when ambiguous (e.g. "john" already hit exact above)
        if (nameKey.length < compactBookKey(prefixMatch.name).length) {
          prefixMatch = book;
        }
      }
    }
  }

  return prefixMatch;
}

// ============================================================================
// 1. parseOsisRef
// ============================================================================

/**
 * Converts OpenBible OSIS references (e.g., `"Acts.16.12"`, `"2Kgs.20.20"`,
 * `"1Cor.1.2"`, `"Rev.2.1"`, or verse ranges `"Acts.16.11-15"` / `"Acts.16.11-Acts.16.15"`)
 * into a structured `ScriptureRef` using `BIBLE_BOOK_BY_OSIS`.
 */
export function parseOsisRef(osis: string): ScriptureRef | null {
  const trimmed = osis.trim();
  if (!trimmed) return null;

  // Match optional range: "Acts.16.11-Acts.16.15" or "Acts.16.11-15" or "Acts.16.12" or "Acts.16"
  const rangeMatch = trimmed.match(
    /^([1-3]?[A-Za-z]+)\.(\d+)(?:\.(\d+))?(?:-(?:[1-3]?[A-Za-z]+\.\d+\.)?(\d+))?$/,
  );
  if (!rangeMatch) return null;

  const osisCode = rangeMatch[1];
  const book =
    BIBLE_BOOK_BY_OSIS[osisCode] ?? OSIS_LOWER_TO_BOOK[osisCode.toLowerCase()];
  if (!book) return null;

  const chapter = Number.parseInt(rangeMatch[2], 10);
  if (!Number.isFinite(chapter) || chapter < 1 || chapter > book.chapters) {
    return null;
  }

  const verseStartRaw = rangeMatch[3] ? Number.parseInt(rangeMatch[3], 10) : undefined;
  const verseEndRaw = rangeMatch[4] ? Number.parseInt(rangeMatch[4], 10) : undefined;

  if (verseStartRaw !== undefined && (!Number.isFinite(verseStartRaw) || verseStartRaw < 1)) {
    return null;
  }

  const verseEnd =
    verseStartRaw !== undefined &&
    verseEndRaw !== undefined &&
    Number.isFinite(verseEndRaw) &&
    verseEndRaw >= verseStartRaw
      ? verseEndRaw
      : undefined;

  let label = `${book.abbr} ${chapter}`;
  if (verseStartRaw !== undefined) {
    label =
      verseEnd !== undefined && verseEnd !== verseStartRaw
        ? `${book.abbr} ${chapter}:${verseStartRaw}–${verseEnd}`
        : `${book.abbr} ${chapter}:${verseStartRaw}`;
  }

  const ref: ScriptureRef = {
    bookId: book.id,
    chapter,
    label,
  };
  if (verseStartRaw !== undefined) {
    ref.verseStart = verseStartRaw;
  }
  if (verseEnd !== undefined && verseEnd !== verseStartRaw) {
    ref.verseEnd = verseEnd;
  }

  return ref;
}

// ============================================================================
// 2. parseUserScriptureQuery
// ============================================================================

/**
 * Parses user-typed Scripture references such as `"Acts 16:12"`, `"Rev 3:14"`,
 * `"1 Cor 13"`, `"2 kings 20:20"`, `"rom 16"`, `"john 9:7"`, `"gen 11"`,
 * or OSIS strings like `"Acts.16.12"` into an `ActiveScriptureLocation`,
 * clamping the chapter into the book's valid chapter range (`1..book.chapters`).
 */
export function parseUserScriptureQuery(
  query: string,
): ActiveScriptureLocation | null {
  const trimmed = query.trim().replace(/\s+/g, ' ');
  if (!trimmed) return null;

  // Fast path: valid OSIS reference pasted directly (e.g. "Acts.16.12")
  if (/^[1-3]?[A-Za-z]+\.\d+(?:\.\d+)?/.test(trimmed)) {
    const osisParsed = parseOsisRef(trimmed);
    if (osisParsed) {
      return osisParsed.verseStart !== undefined
        ? {
            bookId: osisParsed.bookId,
            chapter: osisParsed.chapter,
            verse: osisParsed.verseStart,
          }
        : {
            bookId: osisParsed.bookId,
            chapter: osisParsed.chapter,
          };
    }
  }

  // Pattern: <book name/abbr> [<chapter>[:.<verse>[-<verseEnd>]]]
  // Handles optional leading book ordinal ("1 Cor", "2 kings", "1st John", "II Kgs", "1cor")
  const match = trimmed.match(
    /^((?:(?:[1-3](?:st|nd|rd)?|i{1,3}|first|second|third)\s*)?[a-zA-Z][a-zA-Z\s.-]*?)(?:\s+(\d+)(?:\s*[:.,v]\s*(\d+)(?:\s*[-–—]\s*\d+)?)?)?$/i,
  );
  if (!match) return null;

  const rawBook = match[1].replace(/[.\s]+$/, '').trim();
  const book = resolveBookMeta(rawBook);
  if (!book) return null;

  const rawChapterStr = match[2];
  const rawVerseStr = match[3];

  if (!rawChapterStr) {
    return {
      bookId: book.id,
      chapter: 1,
    };
  }

  const parsedFirstNum = Number.parseInt(rawChapterStr, 10);
  if (!Number.isFinite(parsedFirstNum)) return null;

  const parsedSecondNum = rawVerseStr
    ? Number.parseInt(rawVerseStr, 10)
    : undefined;

  // Single-chapter book convenience: "Jude 14" -> chapter 1, verse 14
  if (book.chapters === 1 && parsedSecondNum === undefined && parsedFirstNum > 1) {
    return {
      bookId: book.id,
      chapter: 1,
      verse: parsedFirstNum,
    };
  }

  const chapter = clamp(parsedFirstNum, 1, book.chapters);

  if (parsedSecondNum !== undefined && Number.isFinite(parsedSecondNum) && parsedSecondNum >= 1) {
    return {
      bookId: book.id,
      chapter,
      verse: parsedSecondNum,
    };
  }

  return {
    bookId: book.id,
    chapter,
  };
}

// ============================================================================
// 3. buildPlaceCrossReference
// ============================================================================

/**
 * Cross-references OpenBible `GeocodedPlace` records against curated `Church`
 * and `ArchaeologicalDiscovery` datasets using normalized name/alias matching
 * guarded by strict coordinate proximity (`<= 0.45°` for sites so homonyms such
 * as Antioch in Syria vs. Pisidian Antioch and Caesarea Maritima vs. Caesarea
 * Philippi never cross-match).
 */
export function buildPlaceCrossReference(
  places: GeocodedPlace[],
  churches: Church[],
  discoveries: ArchaeologicalDiscovery[],
): PlaceCrossReference {
  const placeToChurchId: Record<string, string> = {};
  const placeToDiscoveryIds: Record<string, string[]> = {};
  const churchToPlaceEntries: Record<
    string,
    { placeId: string; dist: number; verseCount: number; primaryMatch: boolean }[]
  > = {};

  const churchPrepared = churches.map((church) => ({
    church,
    keys: getChurchMatchKeys(church),
  }));

  const discoveryPrepared = discoveries.map((discovery) => ({
    discovery,
    keys: getDiscoveryMatchKeys(discovery),
  }));

  for (let i = 0; i < places.length; i += 1) {
    const place = places[i];
    const pKeys = getPlaceMatchKeys(place);
    const isPureRegion =
      place.types.includes('region') && !place.types.includes('settlement');

    // --- 1. Match place -> single best church ---
    let bestChurchMatch: {
      churchId: string;
      dist: number;
      primaryMatch: boolean;
    } | null = null;

    for (let j = 0; j < churchPrepared.length; j += 1) {
      const { church, keys: cKeys } = churchPrepared[j];
      const dist = coordDistance(place.lat, place.lng, church.lat, church.lng);

      if (dist <= SITE_COORD_PROXIMITY_MAX_DEG) {
        let matched = false;
        let primaryMatch = false;

        if (pKeys.primary && cKeys.all.has(pKeys.primary)) {
          matched = true;
          primaryMatch = true;
        } else {
          for (const key of pKeys.all) {
            if (cKeys.all.has(key)) {
              matched = true;
              break;
            }
          }
        }

        if (matched) {
          if (
            !bestChurchMatch ||
            (primaryMatch && !bestChurchMatch.primaryMatch) ||
            (primaryMatch === bestChurchMatch.primaryMatch &&
              dist < bestChurchMatch.dist)
          ) {
            bestChurchMatch = {
              churchId: church.id,
              dist,
              primaryMatch,
            };
          }
        }
      } else if (
        isPureRegion &&
        dist <= REGION_CHURCH_PROXIMITY_MAX_DEG &&
        pKeys.primary &&
        pKeys.primary === cKeys.primaryBase
      ) {
        // Exact Roman province centroid match (e.g. Galatia, Pontus, Cappadocia, Bithynia)
        if (!bestChurchMatch || dist < bestChurchMatch.dist) {
          bestChurchMatch = {
            churchId: church.id,
            dist,
            primaryMatch: true,
          };
        }
      }
    }

    if (bestChurchMatch) {
      placeToChurchId[place.id] = bestChurchMatch.churchId;
      if (!churchToPlaceEntries[bestChurchMatch.churchId]) {
        churchToPlaceEntries[bestChurchMatch.churchId] = [];
      }
      churchToPlaceEntries[bestChurchMatch.churchId].push({
        placeId: place.id,
        dist: bestChurchMatch.dist,
        verseCount: place.verseCount,
        primaryMatch: bestChurchMatch.primaryMatch,
      });
    }

    // --- 2. Match place -> archaeological discoveries (strict <= 0.45° guard) ---
    const matchedDiscoveries: { id: string; dist: number }[] = [];

    for (let k = 0; k < discoveryPrepared.length; k += 1) {
      const { discovery, keys: dKeys } = discoveryPrepared[k];
      const dist = coordDistance(
        place.lat,
        place.lng,
        discovery.lat,
        discovery.lng,
      );
      if (dist > SITE_COORD_PROXIMITY_MAX_DEG) continue;

      let matched = false;
      for (const key of pKeys.all) {
        if (dKeys.has(key)) {
          matched = true;
          break;
        }
      }

      if (matched) {
        matchedDiscoveries.push({ id: discovery.id, dist });
      }
    }

    if (matchedDiscoveries.length > 0) {
      matchedDiscoveries.sort((a, b) => a.dist - b.dist);
      placeToDiscoveryIds[place.id] = matchedDiscoveries.map((entry) => entry.id);
    }
  }

  const churchToPlaceIds: Record<string, string[]> = {};
  for (const churchId in churchToPlaceEntries) {
    if (Object.prototype.hasOwnProperty.call(churchToPlaceEntries, churchId)) {
      const entries = churchToPlaceEntries[churchId];
      entries.sort((a, b) => {
        if (a.primaryMatch !== b.primaryMatch) {
          return a.primaryMatch ? -1 : 1;
        }
        if (b.verseCount !== a.verseCount) {
          return b.verseCount - a.verseCount;
        }
        return a.dist - b.dist;
      });
      churchToPlaceIds[churchId] = entries.map((e) => e.placeId);
    }
  }

  return {
    placeToChurchId,
    placeToDiscoveryIds,
    churchToPlaceIds,
  };
}

/**
 * Convenience helper to turn a verse's OpenBible `placeIds[]` into `ResolvedVersePlace[]`
 * enriched with cross-referenced `churchId` and `discoveryIds`.
 */
export function resolveVersePlaces(
  placeIds: string[],
  placesById: Record<string, GeocodedPlace>,
  crossRef: PlaceCrossReference,
): ResolvedVersePlace[] {
  const seen = new Set<string>();
  const resolved: ResolvedVersePlace[] = [];

  for (let i = 0; i < placeIds.length; i += 1) {
    const placeId = placeIds[i];
    if (seen.has(placeId)) continue;
    seen.add(placeId);

    const place = placesById[placeId];
    if (!place) continue;

    resolved.push({
      place,
      churchId: crossRef.placeToChurchId[placeId],
      discoveryIds: crossRef.placeToDiscoveryIds[placeId] ?? [],
      matchedAliases: [],
    });
  }

  return resolved;
}

// ============================================================================
// 4. segmentVerseWithPlaces
// ============================================================================

interface CandidateSpan {
  start: number;
  end: number;
  length: number;
  isPrimaryAlias: boolean;
  placeIndex: number;
  score: number;
  text: string;
}

/**
 * Splits a verse's text into ordered `{ kind: 'text' }` and `{ kind: 'place' }`
 * segments using only the places actually tagged for that specific verse.
 *
 * Uses longest-match-first interval selection with Unicode word-boundary safety
 * (preventing partial-word hits like `"Ur"` inside `"church"` or `"Dan"` inside
 * `"Jordan"`), case-insensitive matching (with uppercase guard for English word
 * homographs like `"On"`, `"No"`, `"Sin"`, `"Put"`), and returns any tagged
 * places not literally found in the translation text as `unmatchedPlaces`.
 */
export function segmentVerseWithPlaces(
  text: string,
  versePlaces: ResolvedVersePlace[],
): SegmentedVerseResult {
  if (!text) {
    return {
      segments: [],
      matchedPlaces: [],
      unmatchedPlaces: versePlaces.slice(),
    };
  }

  if (versePlaces.length === 0) {
    return {
      segments: [{ kind: 'text', text }],
      matchedPlaces: [],
      unmatchedPlaces: [],
    };
  }

  const candidateSpans: CandidateSpan[] = [];

  for (let idx = 0; idx < versePlaces.length; idx += 1) {
    const vp = versePlaces[idx];
    const baseName = stripPlaceDisambiguator(vp.place.name);
    const rawCandidates: { term: string; isPrimary: boolean }[] = [];
    const seenLower = new Set<string>();

    const addCandidate = (term: string, isPrimary: boolean) => {
      const cleaned = term.trim();
      if (cleaned.length < 2) return;
      const lower = cleaned.toLowerCase();
      if (seenLower.has(lower)) return;
      seenLower.add(lower);
      rawCandidates.push({ term: cleaned, isPrimary });
    };

    if (baseName) {
      addCandidate(baseName, true);
    }
    for (let a = 0; a < vp.place.aliases.length; a += 1) {
      const alias = vp.place.aliases[a];
      addCandidate(alias, alias.toLowerCase() === baseName.toLowerCase());
    }
    for (let m = 0; m < vp.matchedAliases.length; m += 1) {
      addCandidate(vp.matchedAliases[m], false);
    }

    for (let c = 0; c < rawCandidates.length; c += 1) {
      const { term, isPrimary } = rawCandidates[c];
      const requireCapitalized = CAPITALIZED_ONLY_HOMOGRAPHS.has(
        term.toLowerCase(),
      );
      const re = buildAliasRegExp(term);
      let match: RegExpExecArray | null;

      while ((match = re.exec(text)) !== null) {
        const matchedText = match[0];
        const start = match.index;
        const end = start + matchedText.length;

        if (!isWordBoundaryAt(text, start, end)) {
          continue;
        }
        if (requireCapitalized && !/^[A-Z]/.test(matchedText)) {
          continue;
        }

        candidateSpans.push({
          start,
          end,
          length: matchedText.length,
          isPrimaryAlias: isPrimary,
          placeIndex: idx,
          score: vp.place.score,
          text: matchedText,
        });
      }
    }
  }

  // Longest-match-first greedy selection so e.g. "Sea of Galilee" beats "Galilee"
  // and "Mount of Olives" beats "Mount".
  candidateSpans.sort((a, b) => {
    if (b.length !== a.length) return b.length - a.length;
    if (a.isPrimaryAlias !== b.isPrimaryAlias) {
      return a.isPrimaryAlias ? -1 : 1;
    }
    if (b.score !== a.score) return b.score - a.score;
    if (a.placeIndex !== b.placeIndex) return a.placeIndex - b.placeIndex;
    return a.start - b.start;
  });

  const accepted: CandidateSpan[] = [];
  for (let i = 0; i < candidateSpans.length; i += 1) {
    const span = candidateSpans[i];
    let overlaps = false;
    for (let j = 0; j < accepted.length; j += 1) {
      const other = accepted[j];
      if (span.start < other.end && span.end > other.start) {
        overlaps = true;
        break;
      }
    }
    if (!overlaps) {
      accepted.push(span);
    }
  }

  // Sort accepted spans left-to-right to construct ordered text/place segments
  accepted.sort((a, b) => a.start - b.start);

  // Collect matched surface strings per placeIndex
  const matchedAliasSets = new Map<number, string[]>();
  for (let i = 0; i < accepted.length; i += 1) {
    const span = accepted[i];
    let list = matchedAliasSets.get(span.placeIndex);
    if (!list) {
      list = [];
      matchedAliasSets.set(span.placeIndex, list);
    }
    if (!list.includes(span.text)) {
      list.push(span.text);
    }
  }

  // Create enriched immutable ResolvedVersePlace copies for matched items
  const enrichedByIndex = new Map<number, ResolvedVersePlace>();
  const matchedPlaces: ResolvedVersePlace[] = [];
  const unmatchedPlaces: ResolvedVersePlace[] = [];

  for (let i = 0; i < versePlaces.length; i += 1) {
    const vp = versePlaces[i];
    const matchedList = matchedAliasSets.get(i);
    if (matchedList && matchedList.length > 0) {
      const enriched: ResolvedVersePlace = {
        ...vp,
        matchedAliases: matchedList,
      };
      enrichedByIndex.set(i, enriched);
      matchedPlaces.push(enriched);
    } else {
      unmatchedPlaces.push(vp);
    }
  }

  const segments: VerseTextSegment[] = [];
  let cursor = 0;

  for (let i = 0; i < accepted.length; i += 1) {
    const span = accepted[i];
    if (span.start > cursor) {
      segments.push({
        kind: 'text',
        text: text.slice(cursor, span.start),
      });
    }
    const resolved = enrichedByIndex.get(span.placeIndex) ?? versePlaces[span.placeIndex];
    segments.push({
      kind: 'place',
      text: span.text,
      resolved,
    });
    cursor = span.end;
  }

  if (cursor < text.length) {
    segments.push({
      kind: 'text',
      text: text.slice(cursor),
    });
  }

  return {
    segments,
    matchedPlaces,
    unmatchedPlaces,
  };
}

// ============================================================================
// 5. buildChapterGeoSummary
// ============================================================================

function computeRecommendedGranularity(
  bookMeta: BibleBookMeta | undefined,
  bookContext: BookGeoContext | null,
  chapterContext: ChapterLocationContext | null,
  uniquePlaceCount: number,
  versesWithGeoCount: number,
): 'chapter' | 'verse' | 'both' {
  if (chapterContext) {
    if (
      chapterContext.granularity === 'chapter' &&
      uniquePlaceCount >= 4 &&
      versesWithGeoCount >= 3
    ) {
      return 'both';
    }
    return chapterContext.granularity;
  }

  if (uniquePlaceCount <= 1) {
    return 'chapter';
  }

  const isEpistle =
    bookMeta?.category === 'Pauline Epistles' ||
    bookMeta?.category === 'General Epistles';

  if (isEpistle) {
    return 'both';
  }

  if (uniquePlaceCount >= 3 && versesWithGeoCount >= 2) {
    return 'verse';
  }

  const hasBookLevelAnchors = Boolean(
    bookContext?.provenance || bookContext?.destination,
  );
  return hasBookLevelAnchors ? 'both' : 'verse';
}

/**
 * Computes the complete geographic intelligence payload for a Bible chapter:
 * recommended reading granularity, deduplicated chapter places in first-mention
 * order, verse-by-verse travel trail, linked early churches, linked
 * archaeological discoveries, and unified `AtlasMap`-ready `ScriptureMapPin[]`.
 */
export function buildChapterGeoSummary(
  params: BuildChapterGeoSummaryParams,
): ChapterGeoSummary {
  const {
    bookId,
    chapter,
    bookContext: rawBookContext,
    bookGeoIndex,
    placesById,
    churches,
    discoveries,
    crossRef,
  } = params;

  const bookMeta = BIBLE_BOOK_BY_ID[bookId];
  const bookContext = rawBookContext ?? null;
  const chapterContext = bookContext?.chapterContexts?.[chapter] ?? null;

  const churchById = new Map<string, Church>();
  for (let i = 0; i < churches.length; i += 1) {
    churchById.set(churches[i].id, churches[i]);
  }

  const discoveryById = new Map<string, ArchaeologicalDiscovery>();
  for (let i = 0; i < discoveries.length; i += 1) {
    discoveryById.set(discoveries[i].id, discoveries[i]);
  }

  // --- 1. Aggregate chapter places and per-verse resolved places ---
  const chapterVerseMap = bookGeoIndex?.[String(chapter)] ?? {};
  const verseNumbers = Object.keys(chapterVerseMap)
    .map((k) => Number.parseInt(k, 10))
    .filter((n) => Number.isFinite(n) && n >= 1)
    .sort((a, b) => a - b);

  const mentionMap = new Map<string, ChapterPlaceMention>();
  const versePlacesMap: Record<number, ResolvedVersePlace[]> = {};
  let versesWithGeoCount = 0;

  for (let i = 0; i < verseNumbers.length; i += 1) {
    const verseNum = verseNumbers[i];
    const placeIds = chapterVerseMap[String(verseNum)] ?? [];
    const resolvedForVerse = resolveVersePlaces(placeIds, placesById, crossRef);

    if (resolvedForVerse.length > 0) {
      versePlacesMap[verseNum] = resolvedForVerse;
      versesWithGeoCount += 1;
    }

    for (let j = 0; j < resolvedForVerse.length; j += 1) {
      const vp = resolvedForVerse[j];
      const existing = mentionMap.get(vp.place.id);
      if (existing) {
        if (!existing.verses.includes(verseNum)) {
          existing.verses.push(verseNum);
          existing.mentionCount += 1;
        }
      } else {
        mentionMap.set(vp.place.id, {
          place: vp.place,
          verses: [verseNum],
          firstVerse: verseNum,
          mentionCount: 1,
          churchId: vp.churchId,
          discoveryIds: vp.discoveryIds,
        });
      }
    }
  }

  const chapterPlaces = Array.from(mentionMap.values()).sort((a, b) => {
    if (a.firstVerse !== b.firstVerse) return a.firstVerse - b.firstVerse;
    return b.mentionCount - a.mentionCount;
  });

  // --- 2. Recommended granularity ---
  const recommendedGranularity = computeRecommendedGranularity(
    bookMeta,
    bookContext,
    chapterContext,
    chapterPlaces.length,
    versesWithGeoCount,
  );

  // --- 3. Ordered chapter travel trail (for chapters with >= 2 distinct places) ---
  const rawTrail: ChapterTrailPoint[] = [];
  if (chapterPlaces.length >= 2) {
    for (let i = 0; i < chapterPlaces.length; i += 1) {
      const mention = chapterPlaces[i];
      const prev = rawTrail.length > 0 ? rawTrail[rawTrail.length - 1] : null;
      if (
        prev &&
        coordDistance(prev.lat, prev.lng, mention.place.lat, mention.place.lng) <
          0.005
      ) {
        continue;
      }
      rawTrail.push({
        lat: mention.place.lat,
        lng: mention.place.lng,
        label: formatPlaceDisplayName(mention.place),
        verse: mention.firstVerse,
        placeId: mention.place.id,
        churchId: mention.churchId,
      });
    }
  }
  const chapterTrail = rawTrail.length >= 2 ? rawTrail : [];

  // --- 4. Linked churches (chapter-context first, then verse mentions) ---
  const linkedChurchIds: string[] = [];
  const churchIdSet = new Set<string>();
  const addChurchId = (id: string | undefined) => {
    if (!id || churchIdSet.has(id) || !churchById.has(id)) return;
    churchIdSet.add(id);
    linkedChurchIds.push(id);
  };

  if (chapterContext?.churchIds) {
    for (let i = 0; i < chapterContext.churchIds.length; i += 1) {
      addChurchId(chapterContext.churchIds[i]);
    }
  } else if (bookContext) {
    for (let i = 0; i < bookContext.primaryChurchIds.length; i += 1) {
      addChurchId(bookContext.primaryChurchIds[i]);
    }
    addChurchId(bookContext.destination?.churchId);
    addChurchId(bookContext.provenance?.churchId);
  }

  for (let i = 0; i < chapterPlaces.length; i += 1) {
    addChurchId(chapterPlaces[i].churchId);
  }

  // --- 5. Linked discoveries ---
  const linkedDiscoveryIds: string[] = [];
  const discoveryIdSet = new Set<string>();
  const addDiscoveryId = (id: string | undefined) => {
    if (!id || discoveryIdSet.has(id) || !discoveryById.has(id)) return;
    discoveryIdSet.add(id);
    linkedDiscoveryIds.push(id);
  };

  // (a) Book/chapter context discoveries first
  const contextDiscoveryIds =
    chapterContext?.discoveryIds ?? bookContext?.primaryDiscoveryIds ?? [];
  for (let i = 0; i < contextDiscoveryIds.length; i += 1) {
    addDiscoveryId(contextDiscoveryIds[i]);
  }

  // (b) Discoveries whose scriptureRefs directly cite (bookId, chapter)
  for (let i = 0; i < discoveries.length; i += 1) {
    const disc = discoveries[i];
    for (let r = 0; r < disc.scriptureRefs.length; r += 1) {
      const ref = disc.scriptureRefs[r];
      if (ref.bookId === bookId && ref.chapter === chapter) {
        addDiscoveryId(disc.id);
        break;
      }
    }
  }

  // (c) Discoveries matched directly in chapter verses
  for (let i = 0; i < chapterPlaces.length; i += 1) {
    const discIds = chapterPlaces[i].discoveryIds;
    for (let j = 0; j < discIds.length; j += 1) {
      addDiscoveryId(discIds[j]);
    }
  }

  // (d) Discoveries linked to linkedChurchIds
  for (let i = 0; i < linkedChurchIds.length; i += 1) {
    const church = churchById.get(linkedChurchIds[i]);
    if (!church) continue;
    for (let j = 0; j < church.discoveryIds.length; j += 1) {
      addDiscoveryId(church.discoveryIds[j]);
    }
  }

  // --- 6. Unified mapPins for AtlasMap ---
  const mapPins: ScriptureMapPin[] = [];
  const absorbedPlaceIds = new Set<string>();

  const findMatchingMention = (
    name: string,
    lat: number,
    lng: number,
    hintChurchId?: string,
  ): ChapterPlaceMention | undefined => {
    let best: { mention: ChapterPlaceMention; dist: number } | undefined;
    for (let i = 0; i < chapterPlaces.length; i += 1) {
      const mention = chapterPlaces[i];
      if (absorbedPlaceIds.has(mention.place.id)) continue;

      if (hintChurchId && mention.churchId === hintChurchId) {
        return mention;
      }

      const dist = coordDistance(lat, lng, mention.place.lat, mention.place.lng);
      const closeEnough =
        dist <= 0.06 ||
        (dist <= 0.18 && sharesSignificantNameToken(name, mention.place.name));
      if (closeEnough && (!best || dist < best.dist)) {
        best = { mention, dist };
      }
    }
    return best?.mention;
  };

  const findNearbyChurch = (
    name: string,
    lat: number,
    lng: number,
  ): Church | undefined => {
    let best: { church: Church; dist: number } | undefined;
    for (let i = 0; i < churches.length; i += 1) {
      const church = churches[i];
      const dist = coordDistance(lat, lng, church.lat, church.lng);
      const matches =
        dist <= 0.05 ||
        (dist <= 0.18 && sharesSignificantNameToken(name, church.name));
      if (matches && (!best || dist < best.dist)) {
        best = { church, dist };
      }
    }
    return best?.church;
  };

  // (a) Chapter-specific keyPlaces
  const mapContextRoleToPinRole = (
    role: NonNullable<ChapterLocationContext['keyPlaces']>[number]['role'],
  ): ScriptureMapPinRole => {
    if (role === 'destination') return 'destination';
    if (role === 'written-from') return 'written-from';
    if (role === 'mentioned') return 'verse';
    return 'chapter-setting';
  };

  const keyPlaces = chapterContext?.keyPlaces ?? [];
  for (let i = 0; i < keyPlaces.length; i += 1) {
    const kp = keyPlaces[i];
    const mention = findMatchingMention(kp.name, kp.lat, kp.lng);
    const nearbyChurch = mention?.churchId
      ? churchById.get(mention.churchId)
      : findNearbyChurch(kp.name, kp.lat, kp.lng);

    if (mention) {
      absorbedPlaceIds.add(mention.place.id);
    }

    const pinDiscIds = new Set<string>();
    if (mention) {
      for (let d = 0; d < mention.discoveryIds.length; d += 1) {
        pinDiscIds.add(mention.discoveryIds[d]);
      }
    }
    if (nearbyChurch) {
      for (let d = 0; d < nearbyChurch.discoveryIds.length; d += 1) {
        if (discoveryById.has(nearbyChurch.discoveryIds[d])) {
          pinDiscIds.add(nearbyChurch.discoveryIds[d]);
        }
      }
    }

    mapPins.push({
      id: `ctx:${bookId}:${chapter}:${i}`,
      name: kp.name,
      modernName: mention?.place.modernName ?? nearbyChurch?.modernName,
      lat: kp.lat,
      lng: kp.lng,
      role: mapContextRoleToPinRole(kp.role),
      source: 'chapter-context',
      note: kp.note,
      verseNumbers: mention?.verses,
      firstVerse: mention?.firstVerse,
      placeId: mention?.place.id,
      churchId: nearbyChurch?.id,
      discoveryIds: Array.from(pinDiscIds),
    });
  }

  // (b) Book-level destination & provenance pins for Epistles/Apocalyptic letters
  // or whenever a chapter has neither curated keyPlaces nor verse mentions.
  const isLetterOrApocalyptic =
    bookMeta?.category === 'Pauline Epistles' ||
    bookMeta?.category === 'General Epistles' ||
    bookMeta?.category === 'Apocalyptic';

  const shouldIncludeBookAnchors =
    isLetterOrApocalyptic ||
    (keyPlaces.length === 0 && chapterPlaces.length === 0);

  if (shouldIncludeBookAnchors && bookContext) {
    const anchors: {
      key: 'destination' | 'provenance';
      role: 'destination' | 'written-from';
      anchor: NonNullable<BookGeoContext['destination']>;
    }[] = [];

    if (bookContext.destination) {
      anchors.push({
        key: 'destination',
        role: 'destination',
        anchor: bookContext.destination,
      });
    }
    if (bookContext.provenance) {
      anchors.push({
        key: 'provenance',
        role: 'written-from',
        anchor: bookContext.provenance,
      });
    }

    for (let i = 0; i < anchors.length; i += 1) {
      const { key, role, anchor } = anchors[i];
      const alreadyCovered = mapPins.some(
        (pin) =>
          (anchor.churchId && pin.churchId === anchor.churchId) ||
          coordDistance(pin.lat, pin.lng, anchor.lat, anchor.lng) <= 0.12,
      );
      if (alreadyCovered) continue;

      const mention = findMatchingMention(
        anchor.placeName,
        anchor.lat,
        anchor.lng,
        anchor.churchId,
      );
      if (mention) {
        absorbedPlaceIds.add(mention.place.id);
      }

      const validAnchorChurchId =
        anchor.churchId && churchById.has(anchor.churchId)
          ? anchor.churchId
          : mention?.churchId;
      const anchorChurch = validAnchorChurchId
        ? churchById.get(validAnchorChurchId)
        : undefined;

      const pinDiscIds = new Set<string>();
      if (mention) {
        for (let d = 0; d < mention.discoveryIds.length; d += 1) {
          pinDiscIds.add(mention.discoveryIds[d]);
        }
      }
      if (anchorChurch) {
        for (let d = 0; d < anchorChurch.discoveryIds.length; d += 1) {
          if (discoveryById.has(anchorChurch.discoveryIds[d])) {
            pinDiscIds.add(anchorChurch.discoveryIds[d]);
          }
        }
      }

      mapPins.push({
        id: `book:${bookId}:${key}`,
        name: anchor.placeName,
        modernName: mention?.place.modernName ?? anchorChurch?.modernName,
        lat: anchor.lat,
        lng: anchor.lng,
        role,
        source: 'book-context',
        note: anchor.note,
        verseNumbers: mention?.verses,
        firstVerse: mention?.firstVerse,
        placeId: mention?.place.id,
        churchId: validAnchorChurchId,
        discoveryIds: Array.from(pinDiscIds),
      });
    }
  }

  // (c) Remaining verse-mentioned places not already covered by curated pins
  for (let i = 0; i < chapterPlaces.length; i += 1) {
    const mention = chapterPlaces[i];
    if (absorbedPlaceIds.has(mention.place.id)) continue;

    mapPins.push({
      id: `place:${mention.place.id}`,
      name: formatPlaceDisplayName(mention.place),
      modernName: mention.place.modernName,
      lat: mention.place.lat,
      lng: mention.place.lng,
      role: 'verse',
      source: 'verse',
      verseNumbers: mention.verses,
      firstVerse: mention.firstVerse,
      placeId: mention.place.id,
      churchId: mention.churchId,
      discoveryIds: mention.discoveryIds,
    });
  }

  return {
    bookId,
    chapter,
    bookContext,
    chapterContext,
    recommendedGranularity,
    chapterPlaces,
    versePlacesMap,
    chapterTrail,
    linkedChurchIds,
    linkedDiscoveryIds,
    mapPins,
  };
}
