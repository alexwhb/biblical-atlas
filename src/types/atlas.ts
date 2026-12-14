export type Testament = 'OT' | 'NT';

export type BookCategory =
  | 'Pentateuch'
  | 'Historical'
  | 'Wisdom & Poetry'
  | 'Major Prophets'
  | 'Minor Prophets'
  | 'Gospels'
  | 'Acts'
  | 'Pauline Epistles'
  | 'General Epistles'
  | 'Apocalyptic';

export interface BibleBookMeta {
  /** Lowercase kebab-case ID matching JSON filenames, e.g., "genesis", "1-corinthians", "acts" */
  id: string;
  /** Standard OSIS book code matching OpenBible geocoding data, e.g., "Gen", "1Cor", "Acts" */
  osis: string;
  /** Display name, e.g., "1 Corinthians" */
  name: string;
  /** Short abbreviation, e.g., "1 Cor" */
  abbr: string;
  testament: Testament;
  category: BookCategory;
  chapters: number;
  order: number;
}

export interface ScriptureRef {
  /** Canonical bookId, e.g., "acts", "revelation", "1-corinthians", "2-kings" */
  bookId: string;
  chapter: number;
  verseStart?: number;
  verseEnd?: number;
  /** Human-readable citation, e.g., "Acts 16:11–15" */
  label: string;
  /** Brief note on what occurs at this reference */
  note?: string;
}

export type ChurchGroup =
  | 'seven-churches'
  | 'apostolic-judea'
  | 'syria-cyprus'
  | 'asia-minor-pauline'
  | 'macedonia-achaia'
  | 'italy-diaspora';

export interface RevelationLetter {
  scriptureRef: ScriptureRef;
  christTitle: string;
  commendation: string;
  critique: string;
  exhortation: string;
  promise: string;
  historicalAllusion: string;
}

export interface Church {
  id: string;
  name: string;
  ancientName: string;
  modernName: string;
  country: string;
  province: string;
  region: string;
  lat: number;
  lng: number;
  group: ChurchGroup;
  foundedDate: string;
  /** Approximate year AD for timeline sorting (e.g., 30, 50, 52) */
  foundedYearSort: number;
  keyFigures: string[];
  summary: string;
  significance: string;
  epistlesTo?: string[];
  epistlesFrom?: string[];
  revelationLetter?: RevelationLetter;
  scriptureRefs: ScriptureRef[];
  discoveryIds: string[];
  routeIds: string[];
  /** Alternate ancient/biblical place names for matching OpenBible geocoded places */
  geoAliases: string[];
  confidence: 'certain' | 'probable' | 'traditional';
}

export type DiscoveryCategory =
  | 'excavation'
  | 'inscription'
  | 'manuscript'
  | 'artifact';

export type HistoricalEra =
  | 'old-testament'
  | 'second-temple-gospels'
  | 'apostolic-churches'
  | 'early-christian';

export interface ArchaeologicalDiscovery {
  id: string;
  title: string;
  siteName: string;
  modernLocation: string;
  country: string;
  lat: number;
  lng: number;
  category: DiscoveryCategory;
  era: HistoricalEra;
  /** Readable archaeological date, e.g., "c. 230 AD" or "c. 840 BC" */
  dateCreated: string;
  /** Numeric year for chronological sorting (negative = BC, positive = AD) */
  yearSort: number;
  discoveryYear: string;
  discoverer: string;
  currentLocation: string;
  summary: string;
  biblicalSignificance: string;
  keyFindings: string[];
  scholarlyNote?: string;
  churchIds: string[];
  scriptureRefs: ScriptureRef[];
  geoAliases: string[];
  confidence: 'confirmed' | 'strong-consensus' | 'debated' | 'traditional';
}

export interface RouteStop {
  label: string;
  lat: number;
  lng: number;
  churchId?: string;
  scriptureRef?: ScriptureRef;
  note: string;
}

export interface BiblicalRoute {
  id: string;
  name: string;
  shortName: string;
  era: string;
  color: string;
  dashed?: boolean;
  description: string;
  scriptureRange: string;
  stops: RouteStop[];
}

export interface ChapterLocationContext {
  title: string;
  summary: string;
  /** Whether geography here is best understood at chapter/letter level vs verse-by-verse movement */
  granularity: 'chapter' | 'verse' | 'both';
  churchIds?: string[];
  discoveryIds?: string[];
  keyPlaces?: {
    name: string;
    lat: number;
    lng: number;
    role: 'setting' | 'destination' | 'written-from' | 'mentioned' | 'journey-stop';
    note?: string;
  }[];
}

export interface BookGeoContext {
  bookId: string;
  writtenDate: string;
  traditionalAuthor: string;
  settingSummary: string;
  provenance?: {
    placeName: string;
    lat: number;
    lng: number;
    churchId?: string;
    note: string;
  };
  destination?: {
    placeName: string;
    lat: number;
    lng: number;
    churchId?: string;
    note: string;
  };
  primaryChurchIds: string[];
  primaryDiscoveryIds: string[];
  primaryRegions: string[];
  chapterContexts?: Record<number, ChapterLocationContext>;
}

/** Compact geocoded ancient place from OpenBible.info Bible Geocoding Data */
export interface GeocodedPlace {
  id: string;
  name: string;
  slug: string;
  types: string[];
  lat: number;
  lng: number;
  modernName: string;
  score: number;
  aliases: string[];
  verseCount: number;
  /** Sample / linked verse references as compact OSIS strings (e.g. "Acts.16.12") */
  sampleVerses: string[];
}

export interface BibleVerse {
  verse: number;
  text: string;
  paragraphStart?: boolean;
}

export interface BibleChapter {
  number: number;
  verses: BibleVerse[];
}

export interface BibleBookContent {
  bookId: string;
  name: string;
  translation: string;
  chapters: Record<string, BibleChapter>;
}

/** Per-book verse-to-placeId index: chapterNum -> verseNum -> placeIds[] */
export type BookGeoIndex = Record<string, Record<string, string[]>>;

export type AppViewMode = 'study' | 'map' | 'churches' | 'archaeology';

export type MapBasemap = 'atlas' | 'terrain' | 'satellite' | 'clean';

export type SelectedEntity =
  | { type: 'church'; id: string }
  | { type: 'discovery'; id: string }
  | { type: 'place'; id: string }
  | null;

export interface ActiveScriptureLocation {
  bookId: string;
  chapter: number;
  verse?: number;
}

export interface MapLayerState {
  showSevenChurches: boolean;
  showOtherChurches: boolean;
  showExcavations: boolean;
  showInscriptions: boolean;
  showManuscripts: boolean;
  showArtifacts: boolean;
  showScripturePlaces: boolean;
  showChapterTrail: boolean;
  activeRouteIds: string[];
  eraFilter: HistoricalEra | 'all';
}

export interface MediaAsset {
  /** Local image path served from public/media/..., e.g. "/media/discoveries/caesarea-pilate-stone.jpg" */
  src: string;
  alt: string;
  caption: string;
  credit: string;
  license: string;
  /** Direct Wikimedia Commons or museum source page URL */
  sourceUrl: string;
  width?: number;
  height?: number;
}

export interface KeyFact {
  label: string;
  value: string;
}

export type CitationSourceType =
  | 'museum'
  | 'encyclopedia'
  | 'excavation-report'
  | 'primary-source'
  | 'unesco'
  | 'reference';

export interface ExternalCitation {
  title: string;
  publisher: string;
  url: string;
  type: CitationSourceType;
  note?: string;
}

export interface EntityEnrichment {
  keyFacts: KeyFact[];
  externalSources: ExternalCitation[];
}

