import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Church as ChurchIcon,
  CornerDownLeft,
  Flame,
  Globe2,
  Landmark,
  MapPin,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  ArchaeologicalDiscovery,
  BibleBookMeta,
  Church,
  GeocodedPlace,
  SelectedEntity,
} from '../types/atlas';
import { BIBLE_BOOKS, BIBLE_BOOK_BY_ID } from '../data/bibleBooks';
import { CHURCHES, CHURCH_BY_ID, CHURCH_GROUP_META } from '../data/churches';
import {
  ARCHAEOLOGICAL_DISCOVERIES,
  DISCOVERY_BY_ID,
  DISCOVERY_CATEGORY_META,
} from '../data/archaeology';

export interface SearchCommandProps {
  isOpen: boolean;
  onClose: () => void;
  places: GeocodedPlace[];
  onSelectEntity: (entity: SelectedEntity) => void;
  onJumpToScripture: (ref: { bookId: string; chapter: number; verse?: number }) => void;
  onFocusOnMap: (lat: number, lng: number, zoom?: number) => void;
}

interface ParsedScriptureJump {
  book: BibleBookMeta;
  chapter: number;
  verse?: number;
  displayRef: string;
}

type SearchResultItem =
  | {
      kind: 'scripture-jump';
      key: string;
      jump: ParsedScriptureJump;
    }
  | {
      kind: 'church';
      key: string;
      church: Church;
    }
  | {
      kind: 'discovery';
      key: string;
      discovery: ArchaeologicalDiscovery;
    }
  | {
      kind: 'place';
      key: string;
      place: GeocodedPlace;
    }
  | {
      kind: 'book';
      key: string;
      book: BibleBookMeta;
    };

interface SearchSection {
  id: string;
  label: string;
  items: SearchResultItem[];
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, "'")
    .toLowerCase()
    .trim();
}

function tokenizeQuery(query: string): string[] {
  return normalizeText(query)
    .split(/[\s,–—-]+/)
    .filter((token) => token.length > 0);
}

// Comprehensive alias map for fast, accurate Scripture reference parsing
const BOOK_ALIAS_TO_ID: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  const add = (alias: string, bookId: string) => {
    const key = normalizeText(alias).replace(/\./g, '').replace(/\s+/g, ' ');
    if (key) {
      map[key] = bookId;
      map[key.replace(/\s+/g, '')] = bookId;
    }
  };

  for (const book of BIBLE_BOOKS) {
    add(book.name, book.id);
    add(book.abbr, book.id);
    add(book.osis, book.id);
    add(book.id.replace(/-/g, ' '), book.id);
  }

  const extras: [string, string[]][] = [
    ['genesis', ['ge', 'gn']],
    ['exodus', ['ex', 'exo']],
    ['leviticus', ['le', 'lv']],
    ['numbers', ['nu', 'nm', 'nb']],
    ['deuteronomy', ['dt', 'deu', 'de']],
    ['joshua', ['jos', 'jsh']],
    ['judges', ['jdg', 'jg', 'jdgs']],
    ['ruth', ['ru', 'rth']],
    ['1-samuel', ['1 sa', '1 sm', '1sa', '1sm', 'i sam', 'i samuel', 'first samuel']],
    ['2-samuel', ['2 sa', '2 sm', '2sa', '2sm', 'ii sam', 'ii samuel', 'second samuel']],
    ['1-kings', ['1 ki', '1 kg', '1ki', '1kg', 'i kgs', 'i kings', 'first kings']],
    ['2-kings', ['2 ki', '2 kg', '2ki', '2kg', 'ii kgs', 'ii kings', 'second kings']],
    ['1-chronicles', ['1 ch', '1ch', 'i chr', 'i chronicles', 'first chronicles']],
    ['2-chronicles', ['2 ch', '2ch', 'ii chr', 'ii chronicles', 'second chronicles']],
    ['ezra', ['ezr']],
    ['nehemiah', ['ne']],
    ['esther', ['est', 'es']],
    ['job', ['jb']],
    ['psalms', ['psalm', 'psa', 'psm', 'pss']],
    ['proverbs', ['pr', 'pro', 'prv']],
    ['ecclesiastes', ['ecc', 'ec', 'qoh']],
    ['song-of-solomon', ['song of songs', 'sos', 'so', 'cant', 'canticles']],
    ['isaiah', ['is', 'isai']],
    ['jeremiah', ['je', 'jr']],
    ['lamentations', ['la']],
    ['ezekiel', ['eze', 'ezk']],
    ['daniel', ['da', 'dn']],
    ['hosea', ['ho']],
    ['joel', ['jl']],
    ['amos', ['am']],
    ['obadiah', ['ob', 'oba']],
    ['jonah', ['jon', 'jnh']],
    ['micah', ['mi']],
    ['nahum', ['na']],
    ['habakkuk', ['hb']],
    ['zephaniah', ['zep', 'zp']],
    ['haggai', ['hg']],
    ['zechariah', ['zec', 'zc']],
    ['malachi', ['ml']],
    ['matthew', ['mt', 'mat']],
    ['mark', ['mk', 'mrk', 'mr']],
    ['luke', ['lk', 'luk', 'lu']],
    ['john', ['jn', 'joh', 'jhn']],
    ['acts', ['ac', 'act']],
    ['romans', ['rm', 'ro']],
    ['1-corinthians', ['1 co', '1co', 'i cor', 'i corinthians', 'first corinthians']],
    ['2-corinthians', ['2 co', '2co', 'ii cor', 'ii corinthians', 'second corinthians']],
    ['galatians', ['ga']],
    ['ephesians', ['ep']],
    ['philippians', ['php', 'pp']],
    ['colossians', ['co']],
    ['1-thessalonians', ['1 th', '1th', '1 thes', 'i thess', 'i thessalonians']],
    ['2-thessalonians', ['2 th', '2th', '2 thes', 'ii thess', 'ii thessalonians']],
    ['1-timothy', ['1 ti', '1ti', '1 tm', 'i tim', 'i timothy']],
    ['2-timothy', ['2 ti', '2ti', '2 tm', 'ii tim', 'ii timothy']],
    ['titus', ['ti', 'tit']],
    ['philemon', ['phm', 'phile', 'pm']],
    ['hebrews', ['he']],
    ['james', ['jam', 'jm', 'ja']],
    ['1-peter', ['1 pe', '1 pt', '1pe', '1pt', 'i pet', 'i peter']],
    ['2-peter', ['2 pe', '2 pt', '2pe', '2pt', 'ii pet', 'ii peter']],
    ['1-john', ['1 jn', '1 jo', '1jn', 'i john', 'i jn']],
    ['2-john', ['2 jn', '2 jo', '2jn', 'ii john', 'ii jn']],
    ['3-john', ['3 jn', '3 jo', '3jn', 'iii john', 'iii jn']],
    ['jude', ['jud', 'jd']],
    ['revelation', ['rv', 're', 'apoc', 'revelations']],
  ];

  for (const [bookId, aliases] of extras) {
    for (const alias of aliases) {
      add(alias, bookId);
    }
  }

  return map;
})();

function resolveBookByNameInput(rawBookPart: string): BibleBookMeta | null {
  const cleaned = normalizeText(rawBookPart)
    .replace(/\./g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return null;

  // Normalize leading Roman numerals: "I Cor" -> "1 Cor", "II Kings" -> "2 Kings"
  const withArabicPrefix = cleaned
    .replace(/^iii\s+/, '3 ')
    .replace(/^ii\s+/, '2 ')
    .replace(/^i\s+/, '1 ');

  const directId =
    BOOK_ALIAS_TO_ID[withArabicPrefix] ??
    BOOK_ALIAS_TO_ID[withArabicPrefix.replace(/\s+/g, '')];
  if (directId) {
    return BIBLE_BOOK_BY_ID[directId] ?? null;
  }

  // Fallback: unambiguous prefix match on full book name (at least 3 chars)
  if (withArabicPrefix.length >= 3) {
    const compact = withArabicPrefix.replace(/\s+/g, '');
    const prefixMatches = BIBLE_BOOKS.filter((b) => {
      const n = normalizeText(b.name);
      return n.startsWith(withArabicPrefix) || n.replace(/\s+/g, '').startsWith(compact);
    });
    if (prefixMatches.length === 1) {
      return prefixMatches[0];
    }
  }

  return null;
}

function parseScriptureQuery(rawQuery: string): ParsedScriptureJump | null {
  const trimmed = rawQuery.trim().replace(/[:.,]+$/, '');
  if (trimmed.length < 3) return null;

  // Matches e.g. "Acts 16:12", "1 Cor 13", "Rev 3:14-22", "2 Kings 20.12", "John 9 1"
  const match = trimmed.match(
    /^([1-3]?\s*[A-Za-z][A-Za-z.\s]{0,24}?)\s*(\d{1,3})(?:\s*[:.,\s]\s*(\d{1,3})(?:\s*[-–—]\s*\d{1,3})?)?$/,
  );
  if (!match) return null;

  const [, rawBook, chapterStr, verseStr] = match;
  const book = resolveBookByNameInput(rawBook);
  if (!book) return null;

  const firstNum = Number.parseInt(chapterStr, 10);
  const secondNum = verseStr ? Number.parseInt(verseStr, 10) : undefined;
  if (Number.isNaN(firstNum) || firstNum < 1) return null;

  let chapter = firstNum;
  let verse = secondNum;

  // Single-chapter book convenience (e.g., "Philemon 2" -> Philemon 1:2, "Jude 1" -> Jude 1)
  if (book.chapters === 1 && !verseStr && firstNum > 1 && firstNum <= 25) {
    chapter = 1;
    verse = firstNum;
  }

  if (chapter > book.chapters) return null;
  if (verse !== undefined && (Number.isNaN(verse) || verse < 1 || verse > 176)) {
    return null;
  }

  const displayRef =
    verse !== undefined ? `${book.name} ${chapter}:${verse}` : `${book.name} ${chapter}`;

  return {
    book,
    chapter,
    verse,
    displayRef,
  };
}

// Pre-indexed static records for instant sub-millisecond filtering
interface IndexedChurch {
  church: Church;
  nameNorm: string;
  secondaryNorm: string;
  fullText: string;
}

const INDEXED_CHURCHES: IndexedChurch[] = CHURCHES.map((church) => {
  const groupMeta = CHURCH_GROUP_META[church.group];
  const nameNorm = normalizeText(church.name);
  const secondaryNorm = normalizeText(
    [
      church.ancientName,
      church.modernName,
      church.province,
      church.country,
      church.region,
      ...church.geoAliases,
    ].join(' '),
  );
  const fullText = normalizeText(
    [
      church.name,
      church.ancientName,
      church.modernName,
      church.province,
      church.country,
      church.region,
      groupMeta.label,
      ...church.keyFigures,
      ...(church.epistlesTo ?? []),
      ...(church.epistlesFrom ?? []),
      ...church.geoAliases,
      church.summary,
    ].join(' '),
  );
  return { church, nameNorm, secondaryNorm, fullText };
});

interface IndexedDiscovery {
  discovery: ArchaeologicalDiscovery;
  titleNorm: string;
  metaNorm: string;
  fullText: string;
}

const INDEXED_DISCOVERIES: IndexedDiscovery[] = ARCHAEOLOGICAL_DISCOVERIES.map(
  (discovery) => {
    const catMeta = DISCOVERY_CATEGORY_META[discovery.category];
    const titleNorm = normalizeText(discovery.title);
    const metaNorm = normalizeText(
      [
        discovery.siteName,
        discovery.modernLocation,
        discovery.country,
        discovery.discoverer,
        discovery.category,
        catMeta.label,
        catMeta.shortLabel,
        discovery.currentLocation,
        ...discovery.geoAliases,
      ].join(' '),
    );
    const fullText = normalizeText(
      [
        discovery.title,
        discovery.siteName,
        discovery.modernLocation,
        discovery.country,
        discovery.discoverer,
        discovery.category,
        catMeta.label,
        discovery.currentLocation,
        discovery.dateCreated,
        ...discovery.geoAliases,
        discovery.summary,
      ].join(' '),
    );
    return { discovery, titleNorm, metaNorm, fullText };
  },
);

interface IndexedBook {
  book: BibleBookMeta;
  nameNorm: string;
  abbrNorm: string;
  osisNorm: string;
  fullText: string;
}

const INDEXED_BOOKS: IndexedBook[] = BIBLE_BOOKS.map((book) => ({
  book,
  nameNorm: normalizeText(book.name),
  abbrNorm: normalizeText(book.abbr),
  osisNorm: normalizeText(book.osis),
  fullText: normalizeText(
    `${book.name} ${book.abbr} ${book.osis} ${book.category} ${book.testament === 'OT' ? 'old testament' : 'new testament'}`,
  ),
}));

interface IndexedPlace {
  place: GeocodedPlace;
  nameNorm: string;
  modernNorm: string;
  aliasesNorm: string[];
  fullText: string;
}

function allTokensMatch(haystack: string, tokens: string[]): boolean {
  for (let i = 0; i < tokens.length; i += 1) {
    if (!haystack.includes(tokens[i])) return false;
  }
  return true;
}

interface QuickSuggestion {
  key: string;
  label: string;
  subtitle: string;
  badge: string;
  accent: 'gold' | 'teal' | 'burgundy';
  action:
    | { type: 'church'; churchId: string }
    | { type: 'discovery'; discoveryId: string }
    | { type: 'scripture'; bookId: string; chapter: number; verse?: number };
}

const QUICK_SUGGESTIONS: QuickSuggestion[] = [
  {
    key: 'quick-ephesus',
    label: 'Ephesus',
    subtitle: 'Seven Churches of Revelation · Western Asia Minor (Selçuk, Turkey)',
    badge: 'Church',
    accent: 'gold',
    action: { type: 'church', churchId: 'ephesus' },
  },
  {
    key: 'quick-dura-europos',
    label: 'Dura-Europos',
    subtitle: 'Oldest identified Christian house church & frescoed baptistery (c. 240 AD)',
    badge: 'Excavation',
    accent: 'teal',
    action: { type: 'discovery', discoveryId: 'dura-europos-house-church' },
  },
  {
    key: 'quick-erastus',
    label: 'Erastus Inscription',
    subtitle: 'Roman Corinth pavement inscription linked with Romans 16:23',
    badge: 'Inscription',
    accent: 'teal',
    action: { type: 'discovery', discoveryId: 'corinth-erastus-inscription' },
  },
  {
    key: 'quick-acts-16-12',
    label: 'Acts 16:12',
    subtitle: 'Paul arrives in Philippi, leading Roman colony of Macedonia',
    badge: 'Scripture',
    accent: 'burgundy',
    action: { type: 'scripture', bookId: 'acts', chapter: 16, verse: 12 },
  },
  {
    key: 'quick-revelation-2',
    label: 'Revelation 2',
    subtitle: 'Letters to Ephesus, Smyrna, Pergamum, and Thyatira',
    badge: 'Scripture',
    accent: 'burgundy',
    action: { type: 'scripture', bookId: 'revelation', chapter: 2 },
  },
  {
    key: 'quick-dead-sea-scrolls',
    label: 'Dead Sea Scrolls',
    subtitle: 'Qumran caves preserving 1,000-year-older Hebrew Bible manuscripts',
    badge: 'Manuscript',
    accent: 'teal',
    action: { type: 'discovery', discoveryId: 'qumran-dead-sea-scrolls' },
  },
];

const EXAMPLE_QUERY_CHIPS = [
  'Rev 3:14',
  '1 Cor 13',
  'John 9',
  '2 Kings 20',
  'Corinth',
  'Galilee',
];

export const SearchCommand: React.FC<SearchCommandProps> = ({
  isOpen,
  onClose,
  places,
  onSelectEntity,
  onJumpToScripture,
  onFocusOnMap,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Build lightweight search index over all 1,335 geocoded places once
  const indexedPlaces = useMemo<IndexedPlace[]>(
    () =>
      places.map((place) => {
        const nameNorm = normalizeText(place.name);
        const modernNorm = normalizeText(place.modernName ?? '');
        const aliasesNorm = (place.aliases ?? []).map(normalizeText);
        const fullText = [nameNorm, modernNorm, ...aliasesNorm].join(' ');
        return { place, nameNorm, modernNorm, aliasesNorm, fullText };
      }),
    [places],
  );

  // Reset and autofocus on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      const id = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(id);
    }
    return undefined;
  }, [isOpen]);

  // Compute search sections when query is non-empty
  const sections = useMemo<SearchSection[]>(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];

    const normQuery = normalizeText(trimmed);
    const tokens = tokenizeQuery(trimmed);
    if (tokens.length === 0) return [];

    const built: SearchSection[] = [];

    // 1. Direct Scripture Jump
    const parsedJump = parseScriptureQuery(trimmed);
    if (parsedJump) {
      built.push({
        id: 'scripture-jump',
        label: 'Direct Scripture Jump',
        items: [
          {
            kind: 'scripture-jump',
            key: `jump-${parsedJump.book.id}-${parsedJump.chapter}-${parsedJump.verse ?? 0}`,
            jump: parsedJump,
          },
        ],
      });
    }

    // 2. Biblical Churches
    const matchedChurches: { church: Church; rank: number }[] = [];
    for (const entry of INDEXED_CHURCHES) {
      if (!allTokensMatch(entry.fullText, tokens)) continue;
      let rank = 40;
      if (entry.nameNorm === normQuery) rank = 100;
      else if (entry.nameNorm.startsWith(normQuery)) rank = 90;
      else if (entry.nameNorm.includes(normQuery)) rank = 80;
      else if (entry.secondaryNorm.includes(normQuery)) rank = 70;
      else if (allTokensMatch(`${entry.nameNorm} ${entry.secondaryNorm}`, tokens)) rank = 60;
      if (entry.church.group === 'seven-churches') rank += 2;
      matchedChurches.push({ church: entry.church, rank });
    }
    matchedChurches.sort(
      (a, b) => b.rank - a.rank || a.church.foundedYearSort - b.church.foundedYearSort,
    );
    if (matchedChurches.length > 0) {
      built.push({
        id: 'churches',
        label: 'Biblical Churches',
        items: matchedChurches.slice(0, 6).map(({ church }) => ({
          kind: 'church',
          key: `church-${church.id}`,
          church,
        })),
      });
    }

    // 3. Archaeological Discoveries
    const matchedDiscoveries: { discovery: ArchaeologicalDiscovery; rank: number }[] = [];
    for (const entry of INDEXED_DISCOVERIES) {
      if (!allTokensMatch(entry.fullText, tokens)) continue;
      let rank = 40;
      if (entry.titleNorm === normQuery) rank = 100;
      else if (entry.titleNorm.startsWith(normQuery)) rank = 92;
      else if (entry.titleNorm.includes(normQuery)) rank = 84;
      else if (allTokensMatch(entry.titleNorm, tokens)) rank = 78;
      else if (entry.metaNorm.includes(normQuery)) rank = 70;
      else if (allTokensMatch(`${entry.titleNorm} ${entry.metaNorm}`, tokens)) rank = 64;
      matchedDiscoveries.push({ discovery: entry.discovery, rank });
    }
    matchedDiscoveries.sort(
      (a, b) => b.rank - a.rank || a.discovery.title.localeCompare(b.discovery.title),
    );
    if (matchedDiscoveries.length > 0) {
      built.push({
        id: 'discoveries',
        label: 'Archaeological Discoveries',
        items: matchedDiscoveries.slice(0, 6).map(({ discovery }) => ({
          kind: 'discovery',
          key: `discovery-${discovery.id}`,
          discovery,
        })),
      });
    }

    // 4. Geocoded Biblical Places (top 8 matches sorted by verseCount!)
    const matchedPlaces: { place: GeocodedPlace; tier: number }[] = [];
    for (const entry of indexedPlaces) {
      if (!allTokensMatch(entry.fullText, tokens)) continue;
      let tier = 1;
      if (
        entry.nameNorm === normQuery ||
        entry.aliasesNorm.some((a) => a === normQuery)
      ) {
        tier = 3;
      } else if (
        entry.nameNorm.startsWith(normQuery) ||
        entry.modernNorm.startsWith(normQuery) ||
        entry.aliasesNorm.some((a) => a.startsWith(normQuery))
      ) {
        tier = 2;
      }
      matchedPlaces.push({ place: entry.place, tier });
    }
    matchedPlaces.sort(
      (a, b) =>
        b.tier - a.tier ||
        b.place.verseCount - a.place.verseCount ||
        b.place.score - a.place.score,
    );
    if (matchedPlaces.length > 0) {
      built.push({
        id: 'places',
        label: 'Biblical Places',
        items: matchedPlaces.slice(0, 8).map(({ place }) => ({
          kind: 'place',
          key: `place-${place.id}`,
          place,
        })),
      });
    }

    // 5. Bible Books
    const matchedBooks: { book: BibleBookMeta; rank: number }[] = [];
    for (const entry of INDEXED_BOOKS) {
      if (!allTokensMatch(entry.fullText, tokens)) continue;
      let rank = 40;
      if (
        entry.nameNorm === normQuery ||
        entry.abbrNorm === normQuery ||
        entry.osisNorm === normQuery
      ) {
        rank = 100;
      } else if (
        entry.nameNorm.startsWith(normQuery) ||
        entry.abbrNorm.startsWith(normQuery)
      ) {
        rank = 85;
      } else if (entry.nameNorm.includes(normQuery)) {
        rank = 70;
      }
      matchedBooks.push({ book: entry.book, rank });
    }
    matchedBooks.sort((a, b) => b.rank - a.rank || a.book.order - b.book.order);
    if (matchedBooks.length > 0) {
      built.push({
        id: 'books',
        label: 'Bible Books',
        items: matchedBooks.slice(0, 5).map(({ book }) => ({
          kind: 'book',
          key: `book-${book.id}`,
          book,
        })),
      });
    }

    return built;
  }, [query, indexedPlaces]);

  const flatResults = useMemo(
    () => sections.flatMap((section) => section.items),
    [sections],
  );

  const isEmptyQuery = query.trim().length === 0;
  const selectableCount = isEmptyQuery ? QUICK_SUGGESTIONS.length : flatResults.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (activeIndex >= selectableCount && selectableCount > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, selectableCount]);

  // Ensure keyboard-focused item stays scrolled into view
  useEffect(() => {
    const el = itemRefs.current[activeIndex];
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, isOpen]);

  const executeResult = useCallback(
    (item: SearchResultItem) => {
      switch (item.kind) {
        case 'scripture-jump':
          onJumpToScripture({
            bookId: item.jump.book.id,
            chapter: item.jump.chapter,
            verse: item.jump.verse,
          });
          onClose();
          break;
        case 'church':
          onSelectEntity({ type: 'church', id: item.church.id });
          onFocusOnMap(item.church.lat, item.church.lng, 9);
          onClose();
          break;
        case 'discovery':
          onSelectEntity({ type: 'discovery', id: item.discovery.id });
          onFocusOnMap(item.discovery.lat, item.discovery.lng, 10);
          onClose();
          break;
        case 'place':
          onSelectEntity({ type: 'place', id: item.place.id });
          onFocusOnMap(item.place.lat, item.place.lng, 10);
          onClose();
          break;
        case 'book':
          onJumpToScripture({ bookId: item.book.id, chapter: 1 });
          onClose();
          break;
      }
    },
    [onClose, onFocusOnMap, onJumpToScripture, onSelectEntity],
  );

  const executeQuickSuggestion = useCallback(
    (suggestion: QuickSuggestion) => {
      const { action } = suggestion;
      if (action.type === 'church') {
        const church = CHURCH_BY_ID[action.churchId];
        if (church) {
          onSelectEntity({ type: 'church', id: church.id });
          onFocusOnMap(church.lat, church.lng, 9);
        }
        onClose();
        return;
      }
      if (action.type === 'discovery') {
        const discovery = DISCOVERY_BY_ID[action.discoveryId];
        if (discovery) {
          onSelectEntity({ type: 'discovery', id: discovery.id });
          onFocusOnMap(discovery.lat, discovery.lng, 10);
        }
        onClose();
        return;
      }
      onJumpToScripture({
        bookId: action.bookId,
        chapter: action.chapter,
        verse: action.verse,
      });
      onClose();
    },
    [onClose, onFocusOnMap, onJumpToScripture, onSelectEntity],
  );

  // Capture-phase keyboard handling so Escape closes SearchCommand cleanly before DetailInspector
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (selectableCount > 0) {
          setActiveIndex((prev) => (prev + 1) % selectableCount);
        }
        return;
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (selectableCount > 0) {
          setActiveIndex((prev) => (prev - 1 + selectableCount) % selectableCount);
        }
        return;
      }

      if (event.key === 'Enter') {
        if (selectableCount === 0) return;
        event.preventDefault();
        if (isEmptyQuery) {
          const suggestion = QUICK_SUGGESTIONS[activeIndex];
          if (suggestion) executeQuickSuggestion(suggestion);
        } else {
          const selected = flatResults[activeIndex];
          if (selected) executeResult(selected);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [
    isOpen,
    selectableCount,
    isEmptyQuery,
    activeIndex,
    flatResults,
    onClose,
    executeQuickSuggestion,
    executeResult,
  ]);

  if (!isOpen) return null;

  itemRefs.current = [];
  let runningIndex = 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global Biblical Atlas Search"
      className="fixed inset-0 z-[1300] flex items-start justify-center bg-[#1F1C18]/45 px-3 pt-[8vh] pb-6 backdrop-blur-[2px] sm:px-6 sm:pt-[11vh]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex w-full max-w-[660px] max-h-[78vh] flex-col overflow-hidden rounded-2xl border border-[#DFD5C3] bg-[#FCF9F2] text-[#1F1C18] shadow-[0_24px_70px_rgba(24,19,12,0.34)]">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#E4DCCB] bg-[#F8F5EE] px-4 py-3.5 shrink-0">
          <Search className="h-5 w-5 shrink-0 text-[#8C2F39]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search churches, archaeology, 1,335 biblical places, or jump to Acts 16:12…"
            aria-label="Search atlas and Scripture"
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-[15px] text-[#1F1C18] placeholder:text-[#8A7F70] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search query"
              className="rounded-md p-1 text-[#8A7F70] transition-colors hover:bg-[#EAE2D2] hover:text-[#1F1C18]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="hidden sm:inline-flex items-center rounded-md border border-[#DFD5C3] bg-[#FCF9F2] px-2 py-0.5 font-mono text-[11px] font-medium text-[#6B6256] transition-colors hover:border-[#B8860B] hover:text-[#1F1C18]"
          >
            ESC
          </button>
        </div>

        {/* Results / Empty State Body */}
        <div className="flex-1 overflow-y-auto px-2.5 py-2.5">
          {isEmptyQuery ? (
            <div className="space-y-4 py-1">
              {/* Featured Quick Suggestions */}
              <div>
                <div className="flex items-center justify-between px-2.5 pb-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#8A7F70]">
                    Quick Suggestions
                  </span>
                  <span className="text-[11px] text-[#8A7F70]">
                    {CHURCHES.length} churches · {ARCHAEOLOGICAL_DISCOVERIES.length} discoveries ·{' '}
                    {places.length.toLocaleString()} places
                  </span>
                </div>

                <div className="space-y-0.5">
                  {QUICK_SUGGESTIONS.map((item, index) => {
                    const isActive = activeIndex === index;
                    return (
                      <button
                        key={item.key}
                        ref={(el) => {
                          itemRefs.current[index] = el;
                        }}
                        type="button"
                        onMouseMove={() => {
                          if (activeIndex !== index) setActiveIndex(index);
                        }}
                        onClick={() => executeQuickSuggestion(item)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          isActive
                            ? 'bg-[#F3EBDC] text-[#1F1C18]'
                            : 'hover:bg-[#F7F2E7] text-[#1F1C18]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                              item.accent === 'gold'
                                ? 'border-[#E4C77B] bg-[#FDF6E3] text-[#B8860B]'
                                : item.accent === 'teal'
                                  ? 'border-[#BCE0DC] bg-[#EFF7F6] text-[#0F766E]'
                                  : 'border-[#E8C6CA] bg-[#FBF1F2] text-[#8C2F39]'
                            }`}
                          >
                            {item.action.type === 'church' && <Flame className="h-4 w-4" />}
                            {item.action.type === 'discovery' && (
                              <Landmark className="h-4 w-4" />
                            )}
                            {item.action.type === 'scripture' && (
                              <BookOpen className="h-4 w-4" />
                            )}
                          </span>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[14px] font-semibold text-[#1F1C18] truncate">
                                {item.label}
                              </span>
                              <span className="rounded-full border border-[#E4DCCB] bg-[#FCF9F2] px-2 py-0.5 text-[10.5px] font-medium text-[#6B6256]">
                                {item.badge}
                              </span>
                            </div>
                            <p className="text-[12px] text-[#6B6256] truncate">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>

                        <CornerDownLeft
                          className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                            isActive ? 'opacity-80 text-[#8C2F39]' : 'opacity-0'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Instant Scripture & Place Query Examples */}
              <div className="mx-2 rounded-xl border border-[#E4DCCB] bg-[#F8F5EE] px-3.5 py-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#6B6256]">
                  <Sparkles className="h-3.5 w-3.5 text-[#B8860B]" />
                  Try Instant Scripture Jump or Place Search
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {EXAMPLE_QUERY_CHIPS.map((example) => (
                    <button
                      key={example}
                      type="button"
                      onClick={() => {
                        setQuery(example);
                        inputRef.current?.focus();
                      }}
                      className="rounded-lg border border-[#DFD5C3] bg-[#FCF9F2] px-2.5 py-1 text-[12px] font-medium text-[#3F372C] transition-colors hover:border-[#B8860B] hover:bg-[#FDF6E3] hover:text-[#7A5404]"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : sections.length === 0 ? (
            /* Empty Search Result State */
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E4DCCB] bg-[#F8F5EE] text-[#8A7F70]">
                <Search className="h-5 w-5" />
              </div>
              <p className="mt-3 font-display text-[20px] font-semibold text-[#1F1C18]">
                No matches for “{query.trim()}”
              </p>
              <p className="mt-1 max-w-sm text-[13px] text-[#6B6256]">
                Try a church name like <span className="font-medium text-[#1F1C18]">Ephesus</span>,
                an archaeological find like{' '}
                <span className="font-medium text-[#1F1C18]">Erastus Inscription</span>, or any
                verse such as <span className="font-medium text-[#1F1C18]">Acts 16:12</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                className="mt-4 rounded-lg border border-[#DFD5C3] bg-[#F8F5EE] px-3.5 py-1.5 text-[12.5px] font-medium text-[#1F1C18] transition-colors hover:border-[#B8860B] hover:bg-[#FDF6E3]"
              >
                Clear search
              </button>
            </div>
          ) : (
            /* Categorized Search Results */
            <div className="space-y-3 py-0.5">
              {sections.map((section) => (
                <div key={section.id}>
                  <div className="px-2.5 pt-1 pb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.11em] text-[#8A7F70]">
                    {section.label}
                  </div>
                  <div className="space-y-0.5">
                    {section.items.map((item) => {
                      const idx = runningIndex;
                      runningIndex += 1;
                      const isActive = activeIndex === idx;

                      return (
                        <button
                          key={item.key}
                          ref={(el) => {
                            itemRefs.current[idx] = el;
                          }}
                          type="button"
                          onMouseMove={() => {
                            if (activeIndex !== idx) setActiveIndex(idx);
                          }}
                          onClick={() => executeResult(item)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            item.kind === 'scripture-jump'
                              ? isActive
                                ? 'bg-[#F8EAEB] ring-1 ring-[#8C2F39]/35'
                                : 'bg-[#FBF3F3] hover:bg-[#F8EAEB]'
                              : isActive
                                ? 'bg-[#F3EBDC]'
                                : 'hover:bg-[#F7F2E7]'
                          }`}
                        >
                          {item.kind === 'scripture-jump' && (
                            <ScriptureJumpRow jump={item.jump} isActive={isActive} />
                          )}
                          {item.kind === 'church' && (
                            <ChurchResultRow church={item.church} isActive={isActive} />
                          )}
                          {item.kind === 'discovery' && (
                            <DiscoveryResultRow
                              discovery={item.discovery}
                              isActive={isActive}
                            />
                          )}
                          {item.kind === 'place' && (
                            <PlaceResultRow place={item.place} isActive={isActive} />
                          )}
                          {item.kind === 'book' && (
                            <BookResultRow book={item.book} isActive={isActive} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E4DCCB] bg-[#F8F5EE] px-4 py-2 text-[11.5px] text-[#6B6256] shrink-0">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[#DFD5C3] bg-[#FCF9F2] px-1.5 py-0.5 font-mono text-[10px]">
                ↑↓
              </kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[#DFD5C3] bg-[#FCF9F2] px-1.5 py-0.5 font-mono text-[10px]">
                ↵
              </kbd>
              Open
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[#DFD5C3] bg-[#FCF9F2] px-1.5 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>
              Close
            </span>
          </div>

          <span className="text-[11px] text-[#8A7F70] tabular-nums">
            {isEmptyQuery
              ? 'Ecclesia Atlas Index'
              : `${flatResults.length} result${flatResults.length === 1 ? '' : 's'}`}
          </span>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * RESULT ROW RENDERERS
 * ========================================================================== */

function ScriptureJumpRow({
  jump,
  isActive,
}: {
  jump: ParsedScriptureJump;
  isActive: boolean;
}) {
  return (
    <>
      <div className="flex items-center gap-3 min-w-0">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#8C2F39]/35 bg-[#8C2F39] text-[#FCF9F2] shadow-xs">
          <BookOpen className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <div className="text-[14px] font-semibold text-[#8C2F39] truncate">
            Read {jump.displayRef} in Bible Reader
          </div>
          <div className="text-[12px] text-[#6B6256] truncate">
            {jump.book.category} · {jump.book.testament === 'OT' ? 'Old Testament' : 'New Testament'}
            {jump.verse !== undefined
              ? ` · Chapter ${jump.chapter}, Verse ${jump.verse}`
              : ` · Chapter ${jump.chapter} of ${jump.book.chapters}`}
          </div>
        </div>
      </div>
      <span
        className={`inline-flex items-center gap-1 shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
          isActive
            ? 'bg-[#8C2F39] text-[#FCF9F2]'
            : 'bg-[#FCF9F2] text-[#8C2F39] border border-[#E8C6CA]'
        }`}
      >
        Jump
        <ArrowRight className="h-3 w-3" />
      </span>
    </>
  );
}

function ChurchResultRow({
  church,
  isActive,
}: {
  church: Church;
  isActive: boolean;
}) {
  const isSeven = church.group === 'seven-churches';
  const groupMeta = CHURCH_GROUP_META[church.group];

  return (
    <>
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
            isSeven
              ? 'border-[#D9AE43] bg-[#FDF6E3] text-[#B8860B]'
              : 'border-[#E4DCCB] bg-[#FCF9F2]'
          }`}
          style={!isSeven ? { color: groupMeta.color } : undefined}
        >
          {isSeven ? <Flame className="h-4 w-4" /> : <ChurchIcon className="h-4 w-4" />}
        </span>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-semibold text-[#1F1C18] truncate">
              {church.name}
            </span>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold"
              style={
                isSeven
                  ? { backgroundColor: '#F6E4B4', color: '#7A5404' }
                  : { backgroundColor: `${groupMeta.color}16`, color: groupMeta.color }
              }
            >
              {groupMeta.shortLabel}
            </span>
          </div>
          <div className="text-[12px] text-[#6B6256] truncate">
            {church.modernName}
            {church.country &&
            !church.modernName.toLowerCase().includes(church.country.toLowerCase())
              ? `, ${church.country}`
              : ''}{' '}
            · {church.province} · {church.foundedDate}
          </div>
        </div>
      </div>

      <CornerDownLeft
        className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
          isActive ? 'opacity-80 text-[#B8860B]' : 'opacity-0'
        }`}
      />
    </>
  );
}

function DiscoveryResultRow({
  discovery,
  isActive,
}: {
  discovery: ArchaeologicalDiscovery;
  isActive: boolean;
}) {
  const catMeta = DISCOVERY_CATEGORY_META[discovery.category];

  return (
    <>
      <div className="flex items-center gap-3 min-w-0">
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
          style={{
            backgroundColor: `${catMeta.color}14`,
            borderColor: `${catMeta.color}3D`,
            color: catMeta.color,
          }}
        >
          <Landmark className="h-4 w-4" />
        </span>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[13.5px] font-semibold text-[#1F1C18] truncate">
              {discovery.title}
            </span>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-semibold"
              style={{
                backgroundColor: `${catMeta.color}16`,
                color: catMeta.color,
              }}
            >
              {catMeta.shortLabel}
            </span>
          </div>
          <div className="text-[12px] text-[#6B6256] truncate">
            {discovery.siteName} · {discovery.dateCreated} · {discovery.country}
          </div>
        </div>
      </div>

      <CornerDownLeft
        className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
          isActive ? 'opacity-80 text-[#0F766E]' : 'opacity-0'
        }`}
      />
    </>
  );
}

function PlaceResultRow({
  place,
  isActive,
}: {
  place: GeocodedPlace;
  isActive: boolean;
}) {
  const primaryType = place.types[0]
    ? place.types[0]
        .split(' ')
        .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
        .join(' ')
    : 'Place';

  return (
    <>
      <div className="flex items-center gap-3 min-w-0">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E4DCCB] bg-[#FCF9F2] text-[#6B6256]">
          {place.types[0] === 'region' ? (
            <Globe2 className="h-4 w-4 text-[#8C2F39]" />
          ) : (
            <MapPin className="h-4 w-4 text-[#8C2F39]" />
          )}
        </span>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[13.5px] font-semibold text-[#1F1C18] truncate">
              {place.name}
            </span>
            <span className="shrink-0 rounded-full border border-[#E4DCCB] bg-[#FCF9F2] px-2 py-0.5 text-[10.5px] font-medium text-[#6B6256]">
              {primaryType}
            </span>
          </div>
          <div className="text-[12px] text-[#6B6256] truncate">
            {place.modernName ? `Modern: ${place.modernName}` : 'Ancient biblical site'}
            {' · '}
            <span className="tabular-nums">
              {place.verseCount.toLocaleString()}{' '}
              {place.verseCount === 1 ? 'verse' : 'verses'}
            </span>
          </div>
        </div>
      </div>

      <CornerDownLeft
        className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
          isActive ? 'opacity-80 text-[#8C2F39]' : 'opacity-0'
        }`}
      />
    </>
  );
}

function BookResultRow({
  book,
  isActive,
}: {
  book: BibleBookMeta;
  isActive: boolean;
}) {
  return (
    <>
      <div className="flex items-center gap-3 min-w-0">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E8C6CA] bg-[#FBF1F2] text-[#8C2F39]">
          <BookOpen className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[13.5px] font-semibold text-[#1F1C18] truncate">
              {book.name}
            </span>
            <span className="shrink-0 rounded-full border border-[#E4DCCB] bg-[#FCF9F2] px-2 py-0.5 text-[10.5px] font-medium text-[#6B6256]">
              {book.testament} · {book.category}
            </span>
          </div>
          <div className="text-[12px] text-[#6B6256]">
            {book.chapters} {book.chapters === 1 ? 'chapter' : 'chapters'} · Open Chapter 1
          </div>
        </div>
      </div>

      <CornerDownLeft
        className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
          isActive ? 'opacity-80 text-[#8C2F39]' : 'opacity-0'
        }`}
      />
    </>
  );
}

export default SearchCommand;
