import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Church as ChurchIcon,
  Compass,
  Crosshair,
  Eye,
  EyeOff,
  Flame,
  Globe2,
  Landmark,
  Layers,
  MapPin,
  Maximize2,
  RefreshCw,
  Route as RouteIcon,
  ScrollText,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  ActiveScriptureLocation,
  BibleBookContent,
  BibleBookMeta,
  BibleVerse,
  BookCategory,
  DiscoveryCategory,
  GeocodedPlace,
  SelectedEntity,
  Testament,
} from '../types/atlas';
import { BIBLE_BOOKS, BIBLE_BOOK_BY_ID } from '../data/bibleBooks';
import {
  BOOK_GEO_CONTEXTS,
  FEATURED_STUDY_PASSAGES,
  type FeaturedStudyPassage,
} from '../data/bookContexts';
import { CHURCH_BY_ID, CHURCH_GROUP_META } from '../data/churches';
import {
  DISCOVERY_BY_ID,
  DISCOVERY_CATEGORY_META,
} from '../data/archaeology';
import {
  getCachedBibleBook,
  loadBibleBook,
  prefetchBookBundle,
} from '../lib/dataLoader';
import {
  formatPlaceDisplayName,
  parseUserScriptureQuery,
  segmentVerseWithPlaces,
  type ChapterGeoSummary,
  type ChapterPlaceMention,
  type PlaceCrossReference,
  type ResolvedVersePlace,
  type SegmentedVerseResult,
} from '../lib/scriptureGeo';

export interface BibleReaderProps {
  activeLocation: ActiveScriptureLocation;
  onChangeLocation: (next: ActiveScriptureLocation) => void;
  chapterGeo: ChapterGeoSummary | null;
  placesById: Record<string, GeocodedPlace>;
  crossRef: PlaceCrossReference;
  selectedEntity: SelectedEntity;
  onSelectEntity: (entity: SelectedEntity) => void;
  onFocusOnMap: (lat: number, lng: number, zoom?: number) => void;
  onFitChapterOnMap: () => void;
  onActivateVerseLocations?: (verse: number, places: ResolvedVersePlace[]) => void;
  showChapterTrail: boolean;
  onToggleChapterTrail: () => void;
  showScripturePlaces: boolean;
  onToggleScripturePlaces: () => void;
}

type FontSizeKey = 'sm' | 'md' | 'lg';
type PickerTab = 'featured' | 'NT' | 'OT';
type FeaturedCategoryFilter = 'all' | FeaturedStudyPassage['category'];

type PlaceVisualTier = 'seven-church' | 'church' | 'discovery' | 'place';

interface ClassifiedPlace {
  tier: PlaceVisualTier;
  churchId?: string;
  discoveryIds: string[];
  tooltip: string;
  focusLat: number;
  focusLng: number;
  primaryEntity: Exclude<SelectedEntity, null>;
}

const FONT_SIZE_ORDER: FontSizeKey[] = ['sm', 'md', 'lg'];

const FONT_SIZE_META: Record<
  FontSizeKey,
  { label: string; textClass: string; verseNumClass: string }
> = {
  sm: {
    label: 'S',
    textClass: 'text-[15.5px] leading-[1.82]',
    verseNumClass: 'text-[10.5px] pt-[5px]',
  },
  md: {
    label: 'M',
    textClass: 'text-[17.5px] leading-[1.85]',
    verseNumClass: 'text-[11px] pt-[7px]',
  },
  lg: {
    label: 'L',
    textClass: 'text-[20px] leading-[1.88]',
    verseNumClass: 'text-[11.5px] pt-[9px]',
  },
};

const CATEGORY_ORDER_BY_TESTAMENT: Record<Testament, BookCategory[]> = {
  OT: [
    'Pentateuch',
    'Historical',
    'Wisdom & Poetry',
    'Major Prophets',
    'Minor Prophets',
  ],
  NT: [
    'Gospels',
    'Acts',
    'Pauline Epistles',
    'General Epistles',
    'Apocalyptic',
  ],
};

const FEATURED_CATEGORY_LABELS: Record<FeaturedCategoryFilter, string> = {
  all: 'All Passages',
  'seven-churches': 'Seven Churches',
  'acts-journeys': 'Acts Journeys',
  epistles: 'Epistles',
  gospels: 'Gospels',
  'old-testament': 'Old Testament',
};

const KEY_PLACE_ROLE_LABELS: Record<
  'setting' | 'destination' | 'written-from' | 'mentioned' | 'journey-stop',
  string
> = {
  setting: 'Setting',
  destination: 'Destination',
  'written-from': 'Written From',
  mentioned: 'Mentioned',
  'journey-stop': 'Journey Stop',
};

const INLINE_TIER_STYLES: Record<
  PlaceVisualTier,
  { base: string; active: string; dot: string }
> = {
  'seven-church': {
    base: 'bg-[#FEF3D4]/80 text-[#7A3B06] border-b-[1.5px] border-[#C88A1E] hover:bg-[#FDE7B0]/90',
    active: 'bg-[#FDE4A3] ring-2 ring-[#C88A1E]/75 ring-offset-1 ring-offset-[#FCF9F2]',
    dot: 'bg-[#B45309]',
  },
  church: {
    base: 'bg-[#FCECE7]/80 text-[#7F2816] border-b-[1.5px] border-[#B44B32] hover:bg-[#F9DCD3]/90',
    active: 'bg-[#F7D3C7] ring-2 ring-[#A64B2A]/75 ring-offset-1 ring-offset-[#FCF9F2]',
    dot: 'bg-[#A64B2A]',
  },
  discovery: {
    base: 'bg-[#E6F4F2]/80 text-[#0F5A53] border-b-[1.5px] border-[#0F766E] hover:bg-[#D3ECE8]/90',
    active: 'bg-[#C9E8E3] ring-2 ring-[#0F766E]/75 ring-offset-1 ring-offset-[#FCF9F2]',
    dot: 'bg-[#0F766E]',
  },
  place: {
    base: 'bg-[#EAF1FA]/80 text-[#1D4378] border-b-[1.5px] border-[#3B6EA8] hover:bg-[#DCE7F6]/90',
    active: 'bg-[#D2E2F5] ring-2 ring-[#2563EB]/70 ring-offset-1 ring-offset-[#FCF9F2]',
    dot: 'bg-[#2B5B9A]',
  },
};

function getAdjacentChapter(
  bookId: string,
  chapter: number,
  direction: -1 | 1,
): ActiveScriptureLocation | null {
  const idx = BIBLE_BOOKS.findIndex((b) => b.id === bookId);
  if (idx === -1) return null;
  const current = BIBLE_BOOKS[idx];

  if (direction === -1) {
    if (chapter > 1) {
      return { bookId: current.id, chapter: chapter - 1 };
    }
    if (idx > 0) {
      const prevBook = BIBLE_BOOKS[idx - 1];
      return { bookId: prevBook.id, chapter: prevBook.chapters };
    }
    return null;
  }

  if (chapter < current.chapters) {
    return { bookId: current.id, chapter: chapter + 1 };
  }
  if (idx < BIBLE_BOOKS.length - 1) {
    const nextBook = BIBLE_BOOKS[idx + 1];
    return { bookId: nextBook.id, chapter: 1 };
  }
  return null;
}

function formatCompactVerseList(verses: number[]): string {
  if (verses.length === 0) return '';
  if (verses.length === 1) return `v.${verses[0]}`;
  if (verses.length === 2) return `vv.${verses[0]}, ${verses[1]}`;
  return `vv.${verses[0]}, ${verses[1]} +${verses.length - 2}`;
}

function classifyResolvedPlace(
  resolved: ResolvedVersePlace,
  crossRef: PlaceCrossReference,
): ClassifiedPlace {
  const churchId = resolved.churchId ?? crossRef.placeToChurchId[resolved.place.id];
  const church = churchId ? CHURCH_BY_ID[churchId] : undefined;

  const discoverySet = new Set<string>(resolved.discoveryIds);
  const extraDiscoveries = crossRef.placeToDiscoveryIds[resolved.place.id];
  if (extraDiscoveries) {
    for (let i = 0; i < extraDiscoveries.length; i += 1) {
      discoverySet.add(extraDiscoveries[i]);
    }
  }
  if (church) {
    for (let i = 0; i < church.discoveryIds.length; i += 1) {
      discoverySet.add(church.discoveryIds[i]);
    }
  }
  const discoveryIds = Array.from(discoverySet).filter((id) => Boolean(DISCOVERY_BY_ID[id]));
  const displayName = formatPlaceDisplayName(resolved.place);

  if (church) {
    const isSeven = church.group === 'seven-churches';
    const parts: string[] = [
      church.name,
      isSeven ? 'Seven Churches of Revelation' : 'Biblical Church',
    ];
    if (discoveryIds.length > 0) {
      parts.push(
        `${discoveryIds.length} Archaeological ${
          discoveryIds.length === 1 ? 'Discovery' : 'Discoveries'
        }`,
      );
    }
    return {
      tier: isSeven ? 'seven-church' : 'church',
      churchId: church.id,
      discoveryIds,
      tooltip: `${parts.join(' • ')} — click to inspect`,
      focusLat: church.lat,
      focusLng: church.lng,
      primaryEntity: { type: 'church', id: church.id },
    };
  }

  if (discoveryIds.length > 0) {
    const primaryDiscovery = DISCOVERY_BY_ID[discoveryIds[0]];
    const parts: string[] = [
      displayName,
      `${discoveryIds.length} Archaeological ${
        discoveryIds.length === 1 ? 'Discovery' : 'Discoveries'
      }`,
    ];
    if (primaryDiscovery) {
      parts.push(primaryDiscovery.title);
    }
    return {
      tier: 'discovery',
      discoveryIds,
      tooltip: `${parts.join(' • ')} — click to inspect`,
      focusLat: primaryDiscovery ? primaryDiscovery.lat : resolved.place.lat,
      focusLng: primaryDiscovery ? primaryDiscovery.lng : resolved.place.lng,
      primaryEntity: { type: 'discovery', id: discoveryIds[0] },
    };
  }

  const modernHint =
    resolved.place.modernName &&
    resolved.place.modernName.toLowerCase() !== displayName.toLowerCase()
      ? ` • Modern: ${resolved.place.modernName}`
      : '';

  return {
    tier: 'place',
    discoveryIds: [],
    tooltip: `${displayName}${modernHint} • Biblical Place — click to inspect`,
    focusLat: resolved.place.lat,
    focusLng: resolved.place.lng,
    primaryEntity: { type: 'place', id: resolved.place.id },
  };
}

function isClassifiedPlaceSelected(
  classified: ClassifiedPlace,
  placeId: string,
  selectedEntity: SelectedEntity,
  crossRef: PlaceCrossReference,
): boolean {
  if (!selectedEntity) return false;
  if (selectedEntity.type === 'place') {
    return selectedEntity.id === placeId;
  }
  if (selectedEntity.type === 'church') {
    if (classified.churchId === selectedEntity.id) return true;
    const mappedPlaceIds = crossRef.churchToPlaceIds[selectedEntity.id];
    return Boolean(mappedPlaceIds && mappedPlaceIds.includes(placeId));
  }
  if (selectedEntity.type === 'discovery') {
    return classified.discoveryIds.includes(selectedEntity.id);
  }
  return false;
}

function getDiscoveryChipClasses(category: DiscoveryCategory): {
  chip: string;
  dot: string;
} {
  switch (category) {
    case 'excavation':
      return {
        chip: 'bg-[#FAF0EB] border-[#E4C2B2] text-[#7D351B] hover:bg-[#F5E3DA]',
        dot: 'bg-[#A64B2A]',
      };
    case 'inscription':
      return {
        chip: 'bg-[#EBF2F7] border-[#BCD0E0] text-[#1E4560] hover:bg-[#DFECF4]',
        dot: 'bg-[#2B5B7A]',
      };
    case 'manuscript':
      return {
        chip: 'bg-[#F3EDF6] border-[#D4C0DE] text-[#532C60] hover:bg-[#EAE0F0]',
        dot: 'bg-[#6C3D7A]',
      };
    case 'artifact':
      return {
        chip: 'bg-[#FAF4E4] border-[#E3CE98] text-[#6E4F14] hover:bg-[#F4E9CC]',
        dot: 'bg-[#9C7326]',
      };
  }
}

function getDiscoveryCategoryIcon(category: DiscoveryCategory) {
  switch (category) {
    case 'excavation':
      return Landmark;
    case 'inscription':
      return ScrollText;
    case 'manuscript':
      return BookOpen;
    case 'artifact':
      return Sparkles;
  }
}

export const BibleReader: React.FC<BibleReaderProps> = ({
  activeLocation,
  onChangeLocation,
  chapterGeo,
  placesById,
  crossRef,
  selectedEntity,
  onSelectEntity,
  onFocusOnMap,
  onFitChapterOnMap,
  onActivateVerseLocations,
  showChapterTrail,
  onToggleChapterTrail,
  showScripturePlaces,
  onToggleScripturePlaces,
}) => {
  const currentBook: BibleBookMeta =
    BIBLE_BOOK_BY_ID[activeLocation.bookId] ?? BIBLE_BOOKS[43]; // Fallback to Acts

  // Scripture text loading state (check synchronous cache first to prevent flicker)
  const [bookContent, setBookContent] = useState<BibleBookContent | null>(() =>
    getCachedBibleBook(activeLocation.bookId) ?? null,
  );
  const [isLoadingBook, setIsLoadingBook] = useState<boolean>(
    () => !getCachedBibleBook(activeLocation.bookId),
  );
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState<number>(0);

  // Reader UI controls
  const [fontSize, setFontSize] = useState<FontSizeKey>('md');
  const [showHighlights, setShowHighlights] = useState<boolean>(true);
  const [bannerExpanded, setBannerExpanded] = useState<boolean>(true);
  const [showAllDiscoveries, setShowAllDiscoveries] = useState<boolean>(false);

  // Reset discovery expansion when switching chapters
  useEffect(() => {
    setShowAllDiscoveries(false);
  }, [activeLocation.bookId, activeLocation.chapter]);

  // Quick reference jump input
  const [jumpQuery, setJumpQuery] = useState<string>('');
  const [jumpError, setJumpError] = useState<string | null>(null);

  // Book & Chapter Picker Popover state
  const [pickerOpen, setPickerOpen] = useState<boolean>(false);
  const [pickerTab, setPickerTab] = useState<PickerTab>(currentBook.testament);
  const [pickerBookId, setPickerBookId] = useState<string | null>(null);
  const [bookFilter, setBookFilter] = useState<string>('');
  const [featuredCategory, setFeaturedCategory] =
    useState<FeaturedCategoryFilter>('all');

  // Scroll coordination refs
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const verseRefs = useRef<Map<number, HTMLDivElement | null>>(new Map());
  const pickerContainerRef = useRef<HTMLDivElement | null>(null);
  const internalVerseClickRef = useRef<{
    bookId: string;
    chapter: number;
    verse: number;
  } | null>(null);
  const [scrollRequestNonce, setScrollRequestNonce] = useState<number>(0);

  // Load active Bible book whenever bookId or retry nonce changes
  useEffect(() => {
    const cached = getCachedBibleBook(activeLocation.bookId);
    if (cached) {
      setBookContent(cached);
      setIsLoadingBook(false);
      setLoadError(null);
      return;
    }

    let cancelled = false;
    setIsLoadingBook(true);
    setLoadError(null);

    loadBibleBook(activeLocation.bookId)
      .then((content) => {
        if (cancelled) return;
        setBookContent(content);
        setIsLoadingBook(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setBookContent(null);
        setIsLoadingBook(false);
        setLoadError(
          err instanceof Error
            ? err.message
            : `Unable to load ${currentBook.name}.`,
        );
      });

    return () => {
      cancelled = true;
    };
  }, [activeLocation.bookId, currentBook.name, reloadNonce]);

  // Prefetch adjacent books when near book boundaries so cross-book navigation is seamless
  useEffect(() => {
    const nextLoc = getAdjacentChapter(
      activeLocation.bookId,
      activeLocation.chapter,
      1,
    );
    if (nextLoc && nextLoc.bookId !== activeLocation.bookId) {
      prefetchBookBundle(nextLoc.bookId);
    }
    const prevLoc = getAdjacentChapter(
      activeLocation.bookId,
      activeLocation.chapter,
      -1,
    );
    if (prevLoc && prevLoc.bookId !== activeLocation.bookId) {
      prefetchBookBundle(prevLoc.bookId);
    }
  }, [activeLocation.bookId, activeLocation.chapter]);

  // Close Book/Chapter picker on outside click or Escape key
  useEffect(() => {
    if (!pickerOpen) return;

    const handleMouseDown = (e: MouseEvent) => {
      if (
        pickerContainerRef.current &&
        !pickerContainerRef.current.contains(e.target as Node)
      ) {
        setPickerOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPickerOpen(false);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [pickerOpen]);

  // Extract active chapter verses
  const chapterData = useMemo(() => {
    if (!bookContent || bookContent.bookId !== activeLocation.bookId) {
      return null;
    }
    return bookContent.chapters[String(activeLocation.chapter)] ?? null;
  }, [bookContent, activeLocation.bookId, activeLocation.chapter]);

  const chapterVerses: BibleVerse[] = useMemo(
    () => chapterData?.verses ?? [],
    [chapterData],
  );

  // Auto-scroll to active verse (or scroll to top when switching chapters without a verse)
  useEffect(() => {
    if (isLoadingBook || chapterVerses.length === 0) return;

    if (activeLocation.verse === undefined) {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // Avoid jolting scroll if the user just clicked directly on this verse in the reader
    const internal = internalVerseClickRef.current;
    if (
      internal &&
      internal.bookId === activeLocation.bookId &&
      internal.chapter === activeLocation.chapter &&
      internal.verse === activeLocation.verse
    ) {
      internalVerseClickRef.current = null;
      return;
    }

    const targetEl = verseRefs.current.get(activeLocation.verse);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [
    activeLocation.bookId,
    activeLocation.chapter,
    activeLocation.verse,
    chapterVerses,
    isLoadingBook,
    scrollRequestNonce,
  ]);

  // Precompute inline segmentation for every verse in the current chapter
  const segmentedByVerse = useMemo(() => {
    const map = new Map<number, SegmentedVerseResult>();
    const versePlacesMap = chapterGeo?.versePlacesMap;
    for (let i = 0; i < chapterVerses.length; i += 1) {
      const v = chapterVerses[i];
      const vPlaces = versePlacesMap?.[v.verse] ?? [];
      map.set(v.verse, segmentVerseWithPlaces(v.text, vPlaces));
    }
    return map;
  }, [chapterVerses, chapterGeo]);

  // Adjacent chapter navigation targets
  const prevChapterLoc = useMemo(
    () => getAdjacentChapter(activeLocation.bookId, activeLocation.chapter, -1),
    [activeLocation.bookId, activeLocation.chapter],
  );
  const nextChapterLoc = useMemo(
    () => getAdjacentChapter(activeLocation.bookId, activeLocation.chapter, 1),
    [activeLocation.bookId, activeLocation.chapter],
  );

  // Live preview for Quick Reference Jump input
  const liveParsedJump = useMemo(() => {
    if (!jumpQuery.trim()) return null;
    return parseUserScriptureQuery(jumpQuery);
  }, [jumpQuery]);

  // Resolve effective book context even while chapterGeo is loading
  const effectiveBookContext =
    chapterGeo?.bookContext ?? BOOK_GEO_CONTEXTS[activeLocation.bookId] ?? null;
  const effectiveChapterContext =
    chapterGeo?.chapterContext ??
    effectiveBookContext?.chapterContexts?.[activeLocation.chapter] ??
    null;
  const effectiveGranularity =
    chapterGeo?.recommendedGranularity ??
    effectiveChapterContext?.granularity ??
    'chapter';

  // Linked churches, discoveries, and chapter places
  const linkedChurches = useMemo(() => {
    const ids = chapterGeo?.linkedChurchIds ?? [];
    return ids
      .map((id) => CHURCH_BY_ID[id])
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
  }, [chapterGeo]);

  const linkedDiscoveries = useMemo(() => {
    const ids = chapterGeo?.linkedDiscoveryIds ?? [];
    return ids
      .map((id) => DISCOVERY_BY_ID[id])
      .filter((d): d is NonNullable<typeof d> => Boolean(d));
  }, [chapterGeo]);

  const chapterPlaces = chapterGeo?.chapterPlaces ?? [];
  const chapterTrailCount = chapterGeo?.chapterTrail.length ?? 0;

  // Currently selected map place display helper (uses placesById)
  const selectedPlaceInChapter = useMemo(() => {
    if (selectedEntity?.type !== 'place') return null;
    const foundInChapter = chapterPlaces.some(
      (cp) => cp.place.id === selectedEntity.id,
    );
    if (!foundInChapter) return null;
    return placesById[selectedEntity.id] ?? null;
  }, [selectedEntity, chapterPlaces, placesById]);

  // Handlers
  const handleNavigate = useCallback(
    (next: ActiveScriptureLocation) => {
      internalVerseClickRef.current = null;
      onChangeLocation(next);
      setPickerOpen(false);
      if (next.verse !== undefined) {
        setScrollRequestNonce((n) => n + 1);
      }
    },
    [onChangeLocation],
  );

  const handleJumpSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = jumpQuery.trim();
      if (!trimmed) return;
      const parsed = parseUserScriptureQuery(trimmed);
      if (!parsed) {
        setJumpError('Try e.g. "Acts 16:12", "Rev 3:14", or "1 Cor 13"');
        return;
      }
      setJumpError(null);
      setJumpQuery('');
      handleNavigate(parsed);
    },
    [jumpQuery, handleNavigate],
  );

  const handleStepFontSize = useCallback((delta: -1 | 1) => {
    setFontSize((prev) => {
      const idx = FONT_SIZE_ORDER.indexOf(prev);
      const nextIdx = Math.max(
        0,
        Math.min(FONT_SIZE_ORDER.length - 1, idx + delta),
      );
      return FONT_SIZE_ORDER[nextIdx];
    });
  }, []);

  const handleOpenBookPicker = useCallback(
    (initialMode: 'books' | 'chapters' | 'featured') => {
      if (pickerOpen) {
        const isSameMode =
          (initialMode === 'featured' && pickerTab === 'featured') ||
          (initialMode === 'chapters' &&
            pickerTab !== 'featured' &&
            pickerBookId === currentBook.id) ||
          (initialMode === 'books' &&
            pickerTab !== 'featured' &&
            pickerBookId === null);
        if (isSameMode) {
          setPickerOpen(false);
          return;
        }
      }
      setBookFilter('');
      if (initialMode === 'featured') {
        setPickerTab('featured');
        setPickerBookId(null);
      } else if (initialMode === 'chapters') {
        setPickerTab(currentBook.testament);
        setPickerBookId(currentBook.id);
      } else {
        setPickerTab(currentBook.testament);
        setPickerBookId(null);
      }
      setPickerOpen(true);
    },
    [pickerOpen, pickerTab, pickerBookId, currentBook.id, currentBook.testament],
  );

  const handleVerseClick = useCallback(
    (verseNum: number) => {
      const versePlaces = chapterGeo?.versePlacesMap[verseNum] ?? [];
      internalVerseClickRef.current = {
        bookId: activeLocation.bookId,
        chapter: activeLocation.chapter,
        verse: verseNum,
      };
      onChangeLocation({
        bookId: activeLocation.bookId,
        chapter: activeLocation.chapter,
        verse: verseNum,
      });
      if (onActivateVerseLocations) {
        onActivateVerseLocations(verseNum, versePlaces);
      } else if (versePlaces.length > 0) {
        const first = versePlaces[0].place;
        onFocusOnMap(first.lat, first.lng, 8);
      }
    },
    [
      activeLocation.bookId,
      activeLocation.chapter,
      chapterGeo,
      onChangeLocation,
      onActivateVerseLocations,
      onFocusOnMap,
    ],
  );

  const handleInlinePlaceClick = useCallback(
    (e: React.MouseEvent, resolved: ResolvedVersePlace) => {
      e.stopPropagation();
      const classified = classifyResolvedPlace(resolved, crossRef);
      onSelectEntity(classified.primaryEntity);
      onFocusOnMap(classified.focusLat, classified.focusLng, 8);
    },
    [crossRef, onSelectEntity, onFocusOnMap],
  );

  const handleChapterPlacePillClick = useCallback(
    (mention: ChapterPlaceMention) => {
      const targetVerse = mention.firstVerse;
      const versePlaces = chapterGeo?.versePlacesMap[targetVerse] ?? [];

      internalVerseClickRef.current = null;
      onChangeLocation({
        bookId: activeLocation.bookId,
        chapter: activeLocation.chapter,
        verse: targetVerse,
      });
      setScrollRequestNonce((n) => n + 1);
      onActivateVerseLocations?.(targetVerse, versePlaces);

      const churchId =
        mention.churchId ?? crossRef.placeToChurchId[mention.place.id];
      const church = churchId ? CHURCH_BY_ID[churchId] : undefined;
      const discoveryIds =
        mention.discoveryIds.length > 0
          ? mention.discoveryIds
          : crossRef.placeToDiscoveryIds[mention.place.id] ?? [];

      if (church) {
        onSelectEntity({ type: 'church', id: church.id });
        onFocusOnMap(church.lat, church.lng, 8);
      } else if (discoveryIds.length > 0 && DISCOVERY_BY_ID[discoveryIds[0]]) {
        const disc = DISCOVERY_BY_ID[discoveryIds[0]];
        onSelectEntity({ type: 'discovery', id: disc.id });
        onFocusOnMap(disc.lat, disc.lng, 8);
      } else {
        onSelectEntity({ type: 'place', id: mention.place.id });
        onFocusOnMap(mention.place.lat, mention.place.lng, 8);
      }
    },
    [
      activeLocation.bookId,
      activeLocation.chapter,
      chapterGeo,
      crossRef,
      onChangeLocation,
      onActivateVerseLocations,
      onSelectEntity,
      onFocusOnMap,
    ],
  );

  // Filtered books grouped by category for the Picker Popover
  const filteredBookGroups = useMemo(() => {
    if (pickerTab === 'featured') return [];
    const query = bookFilter.trim().toLowerCase();
    const testament: Testament = pickerTab;
    const categories = CATEGORY_ORDER_BY_TESTAMENT[testament];

    // If the user is searching, search across all 66 books so they never miss a book on the other tab
    const candidateBooks = query
      ? BIBLE_BOOKS.filter(
          (b) =>
            b.name.toLowerCase().includes(query) ||
            b.abbr.toLowerCase().includes(query) ||
            b.category.toLowerCase().includes(query),
        )
      : BIBLE_BOOKS.filter((b) => b.testament === testament);

    if (query) {
      const grouped = new Map<BookCategory, BibleBookMeta[]>();
      for (let i = 0; i < candidateBooks.length; i += 1) {
        const b = candidateBooks[i];
        const list = grouped.get(b.category) ?? [];
        list.push(b);
        grouped.set(b.category, list);
      }
      return Array.from(grouped.entries()).map(([category, books]) => ({
        category,
        books,
      }));
    }

    return categories
      .map((category) => ({
        category,
        books: candidateBooks.filter((b) => b.category === category),
      }))
      .filter((g) => g.books.length > 0);
  }, [pickerTab, bookFilter]);

  const filteredFeaturedPassages = useMemo(() => {
    if (featuredCategory === 'all') return FEATURED_STUDY_PASSAGES;
    return FEATURED_STUDY_PASSAGES.filter((p) => p.category === featuredCategory);
  }, [featuredCategory]);

  const pickerSelectedBook = pickerBookId
    ? BIBLE_BOOK_BY_ID[pickerBookId] ?? null
    : null;

  const fontMeta = FONT_SIZE_META[fontSize];
  const canDecreaseFont = fontSize !== 'sm';
  const canIncreaseFont = fontSize !== 'lg';

  // Granularity banner badge config
  const granularityMeta = useMemo(() => {
    if (effectiveGranularity === 'verse') {
      return {
        label: 'Verse-by-Verse Geography',
        icon: Compass,
        badgeClass: 'bg-[#E9F2FA] text-[#1D4E7A] border-[#BFD4E8]',
        accentBar: 'bg-[#2B5B7A]',
        detail:
          chapterPlaces.length > 0
            ? `${chapterPlaces.length} biblical ${
                chapterPlaces.length === 1 ? 'place' : 'places'
              } named in this chapter`
            : 'Click any verse or highlighted place to sync the map',
      };
    }
    if (effectiveGranularity === 'both') {
      return {
        label: 'Chapter Setting + Verse Locations',
        icon: Layers,
        badgeClass: 'bg-[#FBF2DC] text-[#844F09] border-[#E5C57B]',
        accentBar: 'bg-[#B45309]',
        detail:
          chapterPlaces.length > 0
            ? `Regional context + ${chapterPlaces.length} named ${
                chapterPlaces.length === 1 ? 'place' : 'places'
              }`
            : 'Letter context paired with local biblical sites',
      };
    }
    return {
      label: 'Chapter & Letter Context',
      icon: Globe2,
      badgeClass: 'bg-[#F8EFE0] text-[#7D4B12] border-[#DFC79C]',
      accentBar: 'bg-[#9C7326]',
      detail:
        effectiveBookContext?.provenance && effectiveBookContext?.destination
          ? `Written from ${effectiveBookContext.provenance.placeName} • Addressed to ${effectiveBookContext.destination.placeName}`
          : 'Historical setting & regional context for this chapter',
    };
  }, [effectiveGranularity, chapterPlaces.length, effectiveBookContext]);

  const GranularityIcon = granularityMeta.icon;

  return (
    <section
      aria-label="Synchronized Scripture Reader"
      className="relative flex h-full min-h-0 flex-col bg-[#FCF9F2] text-[#1F1C18]"
    >
      {/* =================================================================== */}
      {/* 1. TOP SCRIPTURE NAVIGATION BAR                                     */}
      {/* =================================================================== */}
      <header
        ref={pickerContainerRef}
        className="relative z-30 shrink-0 border-b border-[#E3D9C6] bg-[#FAF6EC]/95 backdrop-blur-sm"
      >
        {/* Row 1: Prev / Book & Chapter Selector / Next + Quick Jump */}
        <div className="flex flex-wrap items-center gap-2 px-3 py-2.5 sm:px-4">
          {/* Chapter stepping + Picker trigger */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={!prevChapterLoc}
              onClick={() => prevChapterLoc && handleNavigate(prevChapterLoc)}
              title={
                prevChapterLoc
                  ? `Previous: ${BIBLE_BOOK_BY_ID[prevChapterLoc.bookId]?.name ?? ''} ${prevChapterLoc.chapter}`
                  : 'Beginning of Scripture'
              }
              aria-label="Previous chapter"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DFD5C3] bg-[#FCF9F2] text-[#4E463B] transition hover:border-[#C9B99B] hover:bg-[#F3ECE0] hover:text-[#1F1C18] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center overflow-hidden rounded-lg border border-[#D8CBB3] bg-[#FCF9F2] shadow-[0_1px_2px_rgba(31,28,24,0.05)]">
              <button
                type="button"
                onClick={() => handleOpenBookPicker('books')}
                aria-expanded={pickerOpen}
                aria-haspopup="dialog"
                className="flex h-8 items-center gap-1.5 px-2.5 text-[13.5px] font-semibold text-[#1F1C18] transition hover:bg-[#F3ECE0]"
                title="Browse all 66 books & featured geo-study passages"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#9A6A1E]" />
                <span className="max-w-[130px] truncate sm:max-w-[165px]">
                  {currentBook.name}
                </span>
              </button>
              <div className="h-4 w-px bg-[#DFD5C3]" />
              <button
                type="button"
                onClick={() => handleOpenBookPicker('chapters')}
                aria-label={`Select chapter in ${currentBook.name}`}
                className="flex h-8 items-center gap-1 px-2 text-[13px] font-semibold tabular-nums text-[#7C4B10] transition hover:bg-[#F3ECE0]"
                title={`Pick chapter in ${currentBook.name} (1–${currentBook.chapters})`}
              >
                <span>{activeLocation.chapter}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#8A7D6A] transition-transform ${
                    pickerOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <button
              type="button"
              disabled={!nextChapterLoc}
              onClick={() => nextChapterLoc && handleNavigate(nextChapterLoc)}
              title={
                nextChapterLoc
                  ? `Next: ${BIBLE_BOOK_BY_ID[nextChapterLoc.bookId]?.name ?? ''} ${nextChapterLoc.chapter}`
                  : 'End of Scripture'
              }
              aria-label="Next chapter"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DFD5C3] bg-[#FCF9F2] text-[#4E463B] transition hover:border-[#C9B99B] hover:bg-[#F3ECE0] hover:text-[#1F1C18] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Quick Featured Passages launcher */}
            <button
              type="button"
              onClick={() => handleOpenBookPicker('featured')}
              title="Open Featured Geo-Study Passages (Seven Churches, Acts, Archaeology)"
              className="hidden h-8 items-center gap-1 rounded-lg border border-[#E4C98B] bg-[#FEF8E8] px-2 text-[11.5px] font-medium text-[#8B530B] transition hover:bg-[#FCEFC9] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#B45309]" />
              <span>Geo-Study</span>
            </button>
          </div>

          {/* Quick Reference Jump Input */}
          <form
            onSubmit={handleJumpSubmit}
            className="relative ml-auto min-w-[155px] flex-1 sm:max-w-[240px]"
          >
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8B7E6A]" />
            <input
              type="text"
              value={jumpQuery}
              onChange={(e) => {
                setJumpQuery(e.target.value);
                if (jumpError) setJumpError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setJumpQuery('');
                  setJumpError(null);
                  (e.currentTarget as HTMLInputElement).blur();
                }
              }}
              placeholder="Jump: Acts 16:12, Rev 3:14…"
              aria-label="Jump to Scripture reference"
              className={`h-8 w-full rounded-lg border bg-[#FCF9F2] py-1 pr-14 pl-8 text-[12.5px] text-[#1F1C18] placeholder-[#968976] transition focus:outline-none ${
                jumpError
                  ? 'border-[#C25641] ring-2 ring-[#C25641]/15'
                  : 'border-[#DFD5C3] focus:border-[#B88C3C] focus:ring-2 focus:ring-[#C89B3C]/20'
              }`}
            />
            {liveParsedJump && (
              <button
                type="submit"
                className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded bg-[#EFE6D2] px-1.5 py-0.5 text-[10.5px] font-semibold text-[#6F4810] transition hover:bg-[#E4D5B5]"
                title="Press Enter to jump"
              >
                {BIBLE_BOOK_BY_ID[liveParsedJump.bookId]?.abbr ?? ''}{' '}
                {liveParsedJump.chapter}
                {liveParsedJump.verse ? `:${liveParsedJump.verse}` : ''}
              </button>
            )}
            {!liveParsedJump && jumpQuery && (
              <button
                type="button"
                onClick={() => {
                  setJumpQuery('');
                  setJumpError(null);
                }}
                aria-label="Clear reference query"
                className="absolute top-1/2 right-2 -translate-y-1/2 text-[#8B7E6A] hover:text-[#1F1C18]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            {jumpError && (
              <div className="absolute top-full right-0 z-40 mt-1 rounded-md border border-[#E5B8AF] bg-[#FDF2F0] px-2.5 py-1 text-[11px] font-medium text-[#9E3329] shadow-sm">
                {jumpError}
              </div>
            )}
          </form>
        </div>

        {/* Row 2: Compact Map Sync & Typography Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ECE4D4] bg-[#F7F2E6]/70 px-3 py-1.5 sm:px-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={onFitChapterOnMap}
              className="inline-flex items-center gap-1 rounded-md border border-[#D8CBB3] bg-[#FCF9F2] px-2 py-1 text-[11.5px] font-medium text-[#3F382F] transition hover:border-[#C2A97A] hover:bg-[#F5ECD9] hover:text-[#1F1C18]"
              title="Zoom and pan the map to fit all geographic sites in this chapter"
            >
              <Maximize2 className="h-3 w-3 text-[#9A6A1E]" />
              <span>Fit Map</span>
            </button>

            <button
              type="button"
              onClick={() => setShowHighlights((prev) => !prev)}
              aria-pressed={showHighlights}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11.5px] font-medium transition ${
                showHighlights
                  ? 'border-[#C9B387] bg-[#FBF2DC] text-[#7A4B0E]'
                  : 'border-[#DFD5C3] bg-[#FCF9F2] text-[#756A5C] hover:bg-[#F3ECE0]'
              }`}
              title="Toggle inline location highlights inside the Scripture text"
            >
              {showHighlights ? (
                <Eye className="h-3 w-3" />
              ) : (
                <EyeOff className="h-3 w-3" />
              )}
              <span>Inline Geo</span>
            </button>

            <button
              type="button"
              onClick={onToggleScripturePlaces}
              aria-pressed={showScripturePlaces}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11.5px] font-medium transition ${
                showScripturePlaces
                  ? 'border-[#B4CBE0] bg-[#EAF2FA] text-[#1E4773]'
                  : 'border-[#DFD5C3] bg-[#FCF9F2] text-[#756A5C] hover:bg-[#F3ECE0]'
              }`}
              title="Show or hide this chapter's biblical places on the map"
            >
              <MapPin className="h-3 w-3" />
              <span>Map Pins</span>
            </button>

            <button
              type="button"
              onClick={onToggleChapterTrail}
              aria-pressed={showChapterTrail}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11.5px] font-medium transition ${
                showChapterTrail
                  ? 'border-[#AED4CE] bg-[#E8F5F3] text-[#0F5E56]'
                  : 'border-[#DFD5C3] bg-[#FCF9F2] text-[#756A5C] hover:bg-[#F3ECE0]'
              }`}
              title="Toggle chronological chapter movement trail on the map"
            >
              <RouteIcon className="h-3 w-3" />
              <span>Trail</span>
              {chapterTrailCount >= 2 && (
                <span className="ml-0.5 rounded-full bg-current/10 px-1 text-[10px] tabular-nums">
                  {chapterTrailCount}
                </span>
              )}
            </button>
          </div>

          {/* Text Size Controls (A- / S|M|L / A+) */}
          <div
            className="inline-flex items-center rounded-md border border-[#DFD5C3] bg-[#FCF9F2] p-0.5"
            role="group"
            aria-label="Scripture text size"
          >
            <button
              type="button"
              disabled={!canDecreaseFont}
              onClick={() => handleStepFontSize(-1)}
              title="Decrease text size"
              aria-label="Decrease text size"
              className="rounded px-1.5 py-0.5 text-[11px] font-semibold text-[#5C5347] transition hover:bg-[#EFE7D8] disabled:cursor-not-allowed disabled:opacity-35"
            >
              A-
            </button>
            <span className="min-w-[22px] text-center text-[10.5px] font-bold tracking-wider text-[#8C611D]">
              {fontMeta.label}
            </span>
            <button
              type="button"
              disabled={!canIncreaseFont}
              onClick={() => handleStepFontSize(1)}
              title="Increase text size"
              aria-label="Increase text size"
              className="rounded px-1.5 py-0.5 text-[11px] font-semibold text-[#5C5347] transition hover:bg-[#EFE7D8] disabled:cursor-not-allowed disabled:opacity-35"
            >
              A+
            </button>
          </div>
        </div>

        {/* ================================================================= */}
        {/* BOOK, CHAPTER & FEATURED GEO-STUDY PICKER POPOVER                 */}
        {/* ================================================================= */}
        {pickerOpen && (
          <div
            role="dialog"
            aria-label="Choose Scripture Book, Chapter, or Featured Study Passage"
            className="absolute top-full right-2 left-2 z-50 mt-1.5 flex max-h-[74vh] flex-col overflow-hidden rounded-2xl border border-[#D8CBB3] bg-[#FCF9F2] shadow-[0_20px_50px_rgba(28,22,14,0.22)] sm:right-3 sm:left-3"
          >
            {/* Popover Tabs */}
            <div className="flex items-center justify-between gap-2 border-b border-[#E5DBC7] bg-[#F6F0E3] px-3 py-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setPickerTab('featured');
                    setPickerBookId(null);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition ${
                    pickerTab === 'featured'
                      ? 'bg-[#B45309] text-[#FCF9F2] shadow-xs'
                      : 'text-[#5C5245] hover:bg-[#EAE0CE]'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Featured Geo-Study</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPickerTab('NT');
                    setPickerBookId(null);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition ${
                    pickerTab === 'NT'
                      ? 'bg-[#2C261F] text-[#FCF9F2] shadow-xs'
                      : 'text-[#5C5245] hover:bg-[#EAE0CE]'
                  }`}
                >
                  New Testament
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPickerTab('OT');
                    setPickerBookId(null);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition ${
                    pickerTab === 'OT'
                      ? 'bg-[#2C261F] text-[#FCF9F2] shadow-xs'
                      : 'text-[#5C5245] hover:bg-[#EAE0CE]'
                  }`}
                >
                  Old Testament
                </button>
              </div>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                aria-label="Close selector"
                className="rounded-lg p-1 text-[#6F6558] transition hover:bg-[#E8DFCE] hover:text-[#1F1C18]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* TAB 1: FEATURED GEO-STUDY PASSAGES */}
            {pickerTab === 'featured' && (
              <div className="flex min-h-0 flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-1.5 border-b border-[#ECE4D4] bg-[#FAF6EC] px-3 py-2">
                  {(
                    Object.keys(FEATURED_CATEGORY_LABELS) as FeaturedCategoryFilter[]
                  ).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFeaturedCategory(cat)}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                        featuredCategory === cat
                          ? 'bg-[#2C261F] text-[#FAF6EC]'
                          : 'border border-[#DFD5C3] bg-[#FCF9F2] text-[#5C5245] hover:bg-[#F2EAD9]'
                      }`}
                    >
                      {FEATURED_CATEGORY_LABELS[cat]}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-2 overflow-y-auto p-3 sm:grid-cols-2">
                  {filteredFeaturedPassages.map((passage) => {
                    const isCurrent =
                      passage.bookId === activeLocation.bookId &&
                      passage.chapter === activeLocation.chapter;
                    return (
                      <button
                        key={passage.id}
                        type="button"
                        onClick={() =>
                          handleNavigate({
                            bookId: passage.bookId,
                            chapter: passage.chapter,
                            verse: passage.verse,
                          })
                        }
                        className={`group flex flex-col rounded-xl border p-3 text-left transition ${
                          isCurrent
                            ? 'border-[#C89B3C] bg-[#FDF6E3] shadow-xs'
                            : 'border-[#E4DAC7] bg-[#FFFDF8] hover:border-[#C9B387] hover:bg-[#FAF4E6]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-md bg-[#F2E6CC] px-2 py-0.5 text-[11px] font-semibold text-[#7A4B0E]">
                            {passage.reference}
                          </span>
                          <div className="flex items-center gap-1.5 text-[10.5px] text-[#7A6F60]">
                            {passage.churchIds.length > 0 && (
                              <span className="inline-flex items-center gap-0.5 text-[#9C4A1A]">
                                <ChurchIcon className="h-3 w-3" />
                                {passage.churchIds.length}
                              </span>
                            )}
                            {passage.discoveryIds.length > 0 && (
                              <span className="inline-flex items-center gap-0.5 text-[#0F766E]">
                                <Landmark className="h-3 w-3" />
                                {passage.discoveryIds.length}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="mt-1.5 text-[13px] font-semibold text-[#1F1C18] group-hover:text-[#7A4B0E]">
                          {passage.title}
                        </div>
                        <div className="mt-0.5 text-[11.5px] font-medium text-[#6B6052]">
                          {passage.subtitle}
                        </div>
                        <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-[#7D7263]">
                          {passage.highlight}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2 & 3: OT / NT BOOK LIST -> CHAPTER GRID */}
            {pickerTab !== 'featured' && (
              <div className="flex min-h-0 flex-1 flex-col">
                {pickerSelectedBook ? (
                  /* Step 2: Chapter Grid for Selected Book */
                  <div className="flex min-h-0 flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2 border-b border-[#ECE4D4] bg-[#FAF6EC] px-3 py-2">
                      <button
                        type="button"
                        onClick={() => setPickerBookId(null)}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[12px] font-medium text-[#5E5447] transition hover:bg-[#ECE3D1] hover:text-[#1F1C18]"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span>All Books</span>
                      </button>
                      <div className="text-right">
                        <div className="font-display text-[17px] font-semibold leading-tight text-[#1F1C18]">
                          {pickerSelectedBook.name}
                        </div>
                        <div className="text-[11px] text-[#7D7263]">
                          {pickerSelectedBook.category} •{' '}
                          {pickerSelectedBook.chapters}{' '}
                          {pickerSelectedBook.chapters === 1
                            ? 'chapter'
                            : 'chapters'}
                        </div>
                      </div>
                    </div>

                    <div className="overflow-y-auto p-3.5">
                      <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8">
                        {Array.from(
                          { length: pickerSelectedBook.chapters },
                          (_, i) => i + 1,
                        ).map((chNum) => {
                          const isCurrent =
                            pickerSelectedBook.id === activeLocation.bookId &&
                            chNum === activeLocation.chapter;
                          const hasCuratedNote = Boolean(
                            BOOK_GEO_CONTEXTS[pickerSelectedBook.id]
                              ?.chapterContexts?.[chNum],
                          );
                          return (
                            <button
                              key={chNum}
                              type="button"
                              onClick={() =>
                                handleNavigate({
                                  bookId: pickerSelectedBook.id,
                                  chapter: chNum,
                                })
                              }
                              title={
                                hasCuratedNote
                                  ? `${pickerSelectedBook.name} ${chNum} — includes curated geographic study notes`
                                  : `${pickerSelectedBook.name} ${chNum}`
                              }
                              className={`relative flex h-9 items-center justify-center rounded-lg border text-[13px] font-semibold tabular-nums transition ${
                                isCurrent
                                  ? 'border-[#B45309] bg-[#B45309] text-[#FCF9F2] shadow-xs'
                                  : 'border-[#E3D9C6] bg-[#FFFDF8] text-[#2D2821] hover:border-[#C89B3C] hover:bg-[#FAF1DC]'
                              }`}
                            >
                              {chNum}
                              {hasCuratedNote && (
                                <span
                                  className={`absolute top-1 right-1 h-1.5 w-1.5 rounded-full ${
                                    isCurrent ? 'bg-[#FDE68A]' : 'bg-[#C88A1E]'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#837768]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C88A1E]" />
                        <span>
                          Chapters marked with gold dot include curated historical
                          &amp; archaeological commentary.
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Step 1: Categorized Book Selector + Search */
                  <div className="flex min-h-0 flex-1 flex-col">
                    <div className="flex items-center gap-2 border-b border-[#ECE4D4] bg-[#FAF6EC] px-3 py-2">
                      <div className="relative flex-1">
                        <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8B7E6A]" />
                        <input
                          type="text"
                          autoFocus
                          value={bookFilter}
                          onChange={(e) => setBookFilter(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && bookFilter.trim()) {
                              const parsed = parseUserScriptureQuery(bookFilter);
                              if (parsed) {
                                handleNavigate(parsed);
                              }
                            }
                          }}
                          placeholder="Filter books or type e.g. 'Romans 16'…"
                          className="h-8 w-full rounded-lg border border-[#DFD5C3] bg-[#FCF9F2] pr-7 pl-8 text-[12.5px] text-[#1F1C18] placeholder-[#968976] focus:border-[#B88C3C] focus:outline-none"
                        />
                        {bookFilter && (
                          <button
                            type="button"
                            onClick={() => setBookFilter('')}
                            className="absolute top-1/2 right-2 -translate-y-1/2 text-[#8B7E6A] hover:text-[#1F1C18]"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setPickerBookId(currentBook.id)}
                        className="shrink-0 rounded-lg border border-[#DEC99A] bg-[#FEF8E8] px-2.5 py-1.5 text-[11.5px] font-semibold text-[#7A4B0E] transition hover:bg-[#FCEFC9]"
                      >
                        {currentBook.abbr} Ch. 1–{currentBook.chapters}
                      </button>
                    </div>

                    <div className="space-y-4 overflow-y-auto p-3.5">
                      {filteredBookGroups.length === 0 ? (
                        <div className="py-8 text-center text-[13px] text-[#7D7263]">
                          No Bible books matching “{bookFilter}”.
                        </div>
                      ) : (
                        filteredBookGroups.map(({ category, books }) => (
                          <div key={category}>
                            <div className="mb-1.5 flex items-center gap-2">
                              <span className="text-[10.5px] font-bold tracking-[0.12em] text-[#8A7D6A] uppercase">
                                {category}
                              </span>
                              <span className="h-px flex-1 bg-[#ECE4D4]" />
                            </div>
                            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                              {books.map((book) => {
                                const isCurrent = book.id === activeLocation.bookId;
                                return (
                                  <button
                                    key={book.id}
                                    type="button"
                                    onClick={() => {
                                      if (book.chapters === 1) {
                                        handleNavigate({
                                          bookId: book.id,
                                          chapter: 1,
                                        });
                                      } else {
                                        setPickerBookId(book.id);
                                      }
                                    }}
                                    className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-[12.5px] transition ${
                                      isCurrent
                                        ? 'border-[#C89B3C] bg-[#FDF5E0] font-semibold text-[#7A4B0E]'
                                        : 'border-[#E6DEC9] bg-[#FFFDF8] font-medium text-[#2A251F] hover:border-[#C9B387] hover:bg-[#F7F0E0]'
                                    }`}
                                  >
                                    <span className="truncate">{book.name}</span>
                                    <span className="ml-1.5 shrink-0 text-[10.5px] tabular-nums text-[#8F8372]">
                                      {book.chapters}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </header>

      {/* =================================================================== */}
      {/* SCROLLABLE PARCHMENT STUDY CANVAS                                   */}
      {/* =================================================================== */}
      <div
        ref={scrollContainerRef}
        className="min-h-0 flex-1 overflow-y-auto scroll-smooth"
      >
        <div className="mx-auto max-w-[760px] px-4 pt-3.5 pb-12 sm:px-7">
          {/* =============================================================== */}
          {/* 2. ADAPTIVE GEOGRAPHICAL CONTEXT BANNER                         */}
          {/* =============================================================== */}
          {(effectiveBookContext ||
            effectiveChapterContext ||
            linkedChurches.length > 0 ||
            linkedDiscoveries.length > 0 ||
            chapterPlaces.length > 0) && (
            <section
              aria-label="Chapter and Book Geographical Context"
              className="relative mb-4 overflow-hidden rounded-2xl border border-[#DFD3BC] bg-[#F7F1E3]/90 shadow-[0_2px_12px_rgba(40,30,15,0.05)]"
            >
              {/* Left architectural accent bar */}
              <div
                className={`absolute top-0 bottom-0 left-0 w-1 ${granularityMeta.accentBar}`}
              />

              {/* Collapsible Header */}
              <button
                type="button"
                onClick={() => setBannerExpanded((prev) => !prev)}
                aria-expanded={bannerExpanded}
                className="flex w-full items-start justify-between gap-3 py-2.5 pr-3.5 pl-4 text-left transition hover:bg-[#F2E9D6]/60"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold tracking-wide uppercase ${granularityMeta.badgeClass}`}
                    >
                      <GranularityIcon className="h-3 w-3" />
                      <span>{granularityMeta.label}</span>
                    </span>

                    {!bannerExpanded && (
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#756A5A]">
                        {linkedChurches.length > 0 && (
                          <span>
                            {linkedChurches.length}{' '}
                            {linkedChurches.length === 1 ? 'church' : 'churches'}
                          </span>
                        )}
                        {linkedDiscoveries.length > 0 && (
                          <span>
                            • {linkedDiscoveries.length}{' '}
                            {linkedDiscoveries.length === 1
                              ? 'discovery'
                              : 'discoveries'}
                          </span>
                        )}
                        {chapterPlaces.length > 0 && (
                          <span>
                            • {chapterPlaces.length}{' '}
                            {chapterPlaces.length === 1 ? 'place' : 'places'}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <h2 className="mt-1.5 font-display text-[19px] font-semibold leading-snug text-[#1F1C18]">
                    {effectiveChapterContext?.title ??
                      `${currentBook.name} ${activeLocation.chapter} — Historical Setting`}
                  </h2>

                  {effectiveBookContext && (
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-[#776C5D]">
                      <span>{effectiveBookContext.traditionalAuthor}</span>
                      <span className="text-[#C6B89E]">•</span>
                      <span>{effectiveBookContext.writtenDate}</span>
                      {effectiveGranularity === 'verse' &&
                        chapterPlaces.length > 0 && (
                          <>
                            <span className="text-[#C6B89E]">•</span>
                            <span className="font-medium text-[#2B5B7A]">
                              {granularityMeta.detail}
                            </span>
                          </>
                        )}
                    </div>
                  )}
                </div>

                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[#7B7060] transition hover:bg-[#E7DCC6]">
                  {bannerExpanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </span>
              </button>

              {/* Collapsible Body */}
              {bannerExpanded && (
                <div className="space-y-2.5 border-t border-[#E6DBC6] px-4 pt-2.5 pb-3">
                  {/* Narrative Geographical Summary */}
                  {(effectiveChapterContext?.summary ||
                    effectiveBookContext?.settingSummary) && (
                    <p className="text-[12.5px] leading-[1.55] text-[#3F382F]">
                      {effectiveChapterContext?.summary ??
                        effectiveBookContext?.settingSummary}
                    </p>
                  )}

                  {/* Provenance -> Destination Strip (especially illuminating for Epistles / Chapter-level context) */}
                  {(effectiveBookContext?.provenance ||
                    effectiveBookContext?.destination) && (
                    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E5D9C2] bg-[#FCF9F2]/90 px-3 py-2 text-[12px]">
                      {effectiveBookContext.provenance && (
                        <button
                          type="button"
                          title={effectiveBookContext.provenance.note}
                          onClick={() => {
                            const prov = effectiveBookContext.provenance;
                            if (!prov) return;
                            if (prov.churchId && CHURCH_BY_ID[prov.churchId]) {
                              onSelectEntity({
                                type: 'church',
                                id: prov.churchId,
                              });
                            }
                            onFocusOnMap(prov.lat, prov.lng, 7);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2D4BA] bg-[#F8F1E1] px-2 py-1 text-left transition hover:border-[#C89B3C] hover:bg-[#F3E6C8]"
                        >
                          <span className="text-[10px] font-bold tracking-wider text-[#8C6D3F] uppercase">
                            Written from
                          </span>
                          <span className="font-semibold text-[#1F1C18]">
                            {effectiveBookContext.provenance.placeName}
                          </span>
                        </button>
                      )}

                      {effectiveBookContext.provenance &&
                        effectiveBookContext.destination && (
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B09B76]" />
                        )}

                      {effectiveBookContext.destination && (
                        <button
                          type="button"
                          title={effectiveBookContext.destination.note}
                          onClick={() => {
                            const dest = effectiveBookContext.destination;
                            if (!dest) return;
                            if (dest.churchId && CHURCH_BY_ID[dest.churchId]) {
                              onSelectEntity({
                                type: 'church',
                                id: dest.churchId,
                              });
                            }
                            onFocusOnMap(dest.lat, dest.lng, 7);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2C2B3] bg-[#FCF1EC] px-2 py-1 text-left transition hover:border-[#B44B32] hover:bg-[#F8E2D8]"
                        >
                          <span className="text-[10px] font-bold tracking-wider text-[#9A432A] uppercase">
                            Addressed to
                          </span>
                          <span className="font-semibold text-[#1F1C18]">
                            {effectiveBookContext.destination.placeName}
                          </span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Curated Key Places for Chapter Context (when defined & helpful) */}
                  {effectiveChapterContext?.keyPlaces &&
                    effectiveChapterContext.keyPlaces.length > 0 &&
                    chapterPlaces.length === 0 && (
                      <div>
                        <div className="mb-1.5 flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.11em] text-[#7D715E] uppercase">
                          <Crosshair className="h-3 w-3 text-[#8C6D3F]" />
                          <span>Key Locations for This Chapter</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {effectiveChapterContext.keyPlaces.map((kp, idx) => (
                            <button
                              key={`${kp.name}-${idx}`}
                              type="button"
                              title={kp.note ?? kp.name}
                              onClick={() => onFocusOnMap(kp.lat, kp.lng, 8)}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD0B8] bg-[#FCF9F2] px-2.5 py-1 text-[11.5px] text-[#302A22] transition hover:border-[#B8924C] hover:bg-[#F5EBD6]"
                            >
                              <MapPin className="h-3 w-3 text-[#9A6A1E]" />
                              <span className="font-medium">{kp.name}</span>
                              <span className="rounded bg-[#EFE6D4] px-1.5 py-[1px] text-[9.5px] font-semibold text-[#7A6A52] uppercase">
                                {KEY_PLACE_ROLE_LABELS[kp.role]}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                  {/* Linked Biblical Churches Strip */}
                  {linkedChurches.length > 0 && (
                    <div>
                      <div className="mb-1.5 flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.11em] text-[#7D715E] uppercase">
                        <ChurchIcon className="h-3 w-3 text-[#A64B2A]" />
                        <span>Linked Biblical Churches</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {linkedChurches.map((church) => {
                          const isSeven = church.group === 'seven-churches';
                          const isSelected =
                            selectedEntity?.type === 'church' &&
                            selectedEntity.id === church.id;
                          const groupMeta = CHURCH_GROUP_META[church.group];
                          return (
                            <button
                              key={church.id}
                              type="button"
                              title={`${church.name} • ${groupMeta.label} (${church.foundedDate}) — inspect & focus map`}
                              onClick={() => {
                                onSelectEntity({
                                  type: 'church',
                                  id: church.id,
                                });
                                onFocusOnMap(church.lat, church.lng, 8);
                              }}
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition ${
                                isSeven
                                  ? 'border-[#E2BF6B] bg-[#FEF4DC] text-[#834608] hover:bg-[#FCE8BC]'
                                  : 'border-[#E3B9AA] bg-[#FCF0EC] text-[#85301C] hover:bg-[#F8E0D7]'
                              } ${
                                isSelected
                                  ? 'ring-2 ring-[#B45309] ring-offset-1 ring-offset-[#F7F1E3]'
                                  : ''
                              }`}
                            >
                              {isSeven ? (
                                <Flame className="h-3 w-3 text-[#B45309]" />
                              ) : (
                                <span
                                  className="h-2 w-2 rounded-full"
                                  style={{ backgroundColor: groupMeta.color }}
                                />
                              )}
                              <span>{church.name}</span>
                              {isSeven && (
                                <span className="text-[9.5px] font-bold tracking-wide text-[#A66510] uppercase">
                                  Rev
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Linked Archaeological Discoveries Strip */}
                  {linkedDiscoveries.length > 0 && (
                    <div>
                      <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.11em] text-[#7D715E] uppercase">
                        <Landmark className="h-3 w-3 text-[#0F766E]" />
                        <span>
                          Linked Archaeological Discoveries ({linkedDiscoveries.length})
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {(showAllDiscoveries
                          ? linkedDiscoveries
                          : linkedDiscoveries.slice(0, 3)
                        ).map((discovery) => {
                          const catMeta =
                            DISCOVERY_CATEGORY_META[discovery.category];
                          const styles = getDiscoveryChipClasses(
                            discovery.category,
                          );
                          const CatIcon = getDiscoveryCategoryIcon(
                            discovery.category,
                          );
                          const isSelected =
                            selectedEntity?.type === 'discovery' &&
                            selectedEntity.id === discovery.id;
                          return (
                            <button
                              key={discovery.id}
                              type="button"
                              title={`${discovery.title} (${discovery.dateCreated}) • ${catMeta.label} — open archaeological dossier`}
                              onClick={() => {
                                onSelectEntity({
                                  type: 'discovery',
                                  id: discovery.id,
                                });
                                onFocusOnMap(discovery.lat, discovery.lng, 9);
                              }}
                              className={`inline-flex max-w-[270px] items-center gap-1.5 rounded-lg border px-2 py-0.5 text-[11px] font-medium transition ${styles.chip} ${
                                isSelected
                                  ? 'ring-2 ring-[#0F766E] ring-offset-1 ring-offset-[#F7F1E3]'
                                  : ''
                              }`}
                            >
                              <CatIcon className="h-3 w-3 shrink-0 opacity-85" />
                              <span className="truncate">{discovery.title}</span>
                            </button>
                          );
                        })}
                        {linkedDiscoveries.length > 3 && (
                          <button
                            type="button"
                            onClick={() =>
                              setShowAllDiscoveries((prev) => !prev)
                            }
                            className="inline-flex items-center rounded-lg border border-[#D8CBB3] bg-[#FCF9F2] px-2 py-0.5 text-[11px] font-semibold text-[#5E5242] transition hover:border-[#B8924C] hover:bg-[#F3E9D4]"
                          >
                            {showAllDiscoveries
                              ? 'Show fewer'
                              : `+${linkedDiscoveries.length - 3} more`}
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Places Named in This Chapter Strip */}
                  {chapterPlaces.length > 0 && (
                    <div>
                      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.11em] text-[#7D715E] uppercase">
                          <MapPin className="h-3 w-3 text-[#2B5B7A]" />
                          <span>
                            Places Named in This Chapter ({chapterPlaces.length})
                          </span>
                        </div>
                        {chapterTrailCount >= 2 && (
                          <button
                            type="button"
                            onClick={onToggleChapterTrail}
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold transition ${
                              showChapterTrail
                                ? 'border-[#9ACBC4] bg-[#E3F4F1] text-[#0F5C55]'
                                : 'border-[#DDD0B8] bg-[#FCF9F2] text-[#6E6354] hover:bg-[#F1E8D5]'
                            }`}
                          >
                            <RouteIcon className="h-3 w-3" />
                            <span>
                              {showChapterTrail
                                ? `Trail On (${chapterTrailCount} stops)`
                                : `Show Trail (${chapterTrailCount} stops)`}
                            </span>
                          </button>
                        )}
                      </div>

                      <div className="flex max-h-[86px] flex-wrap gap-1.5 overflow-y-auto pr-1">
                        {chapterPlaces.map((mention) => {
                          const displayName = formatPlaceDisplayName(
                            mention.place,
                          );
                          const churchId =
                            mention.churchId ??
                            crossRef.placeToChurchId[mention.place.id];
                          const church = churchId
                            ? CHURCH_BY_ID[churchId]
                            : undefined;
                          const linkedDiscIds =
                            mention.discoveryIds.length > 0
                              ? mention.discoveryIds
                              : crossRef.placeToDiscoveryIds[mention.place.id] ??
                                [];
                          const hasDiscovery = linkedDiscIds.length > 0;
                          const dotColor = church
                            ? church.group === 'seven-churches'
                              ? 'bg-[#B45309]'
                              : 'bg-[#A64B2A]'
                            : hasDiscovery
                              ? 'bg-[#0F766E]'
                              : 'bg-[#2B5B9A]';
                          const isSelected =
                            selectedPlaceInChapter?.id === mention.place.id ||
                            (selectedEntity?.type === 'church' &&
                              churchId === selectedEntity.id) ||
                            (selectedEntity?.type === 'discovery' &&
                              linkedDiscIds.includes(selectedEntity.id));

                          return (
                            <button
                              key={mention.place.id}
                              type="button"
                              onClick={() =>
                                handleChapterPlacePillClick(mention)
                              }
                              title={`Jump to ${displayName} (${formatCompactVerseList(mention.verses)}) & focus on map`}
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11.5px] transition ${
                                isSelected
                                  ? 'border-[#2B5B9A] bg-[#E6F0FA] font-semibold text-[#1B4275]'
                                  : 'border-[#DFD4BE] bg-[#FCF9F2] text-[#2F2A22] hover:border-[#BDA77F] hover:bg-[#F4EBDA]'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`}
                              />
                              <span className="font-medium">{displayName}</span>
                              <span className="text-[10.5px] tabular-nums text-[#857867]">
                                ({formatCompactVerseList(mention.verses)})
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Helpful hint when no verse-level places exist in this chapter */}
                  {chapterPlaces.length === 0 &&
                    (linkedChurches.length > 0 ||
                      effectiveBookContext?.provenance ||
                      effectiveBookContext?.destination) && (
                      <div className="flex items-center gap-1.5 text-[11.5px] italic text-[#7F7362]">
                        <Compass className="h-3.5 w-3.5 shrink-0 text-[#A88648]" />
                        <span>
                          No cities are explicitly named in this chapter’s verses
                          — map pins are synchronized to the letter’s historical
                          setting.
                        </span>
                      </div>
                    )}
                </div>
              )}
            </section>
          )}

          {/* =============================================================== */}
          {/* CHAPTER TITLE MASTHEAD                                          */}
          {/* =============================================================== */}
          <div className="mb-5 flex items-end justify-between gap-4 border-b border-[#E8DFCE] pb-3.5">
            <div>
              <div className="text-[10.5px] font-bold tracking-[0.16em] text-[#9A7B46] uppercase">
                {currentBook.testament === 'NT'
                  ? 'New Testament'
                  : 'Old Testament'}{' '}
                • {currentBook.category}
              </div>
              <h1 className="mt-0.5 font-display text-[32px] font-semibold leading-none tracking-tight text-[#1F1C18] sm:text-[36px]">
                {currentBook.name}{' '}
                <span className="text-[#9E6B1E]">{activeLocation.chapter}</span>
              </h1>
            </div>

            {chapterVerses.length > 0 && (
              <div className="shrink-0 text-right text-[11.5px] text-[#837766]">
                <div className="tabular-nums">
                  {chapterVerses.length}{' '}
                  {chapterVerses.length === 1 ? 'verse' : 'verses'}
                </div>
                {activeLocation.verse !== undefined && (
                  <button
                    type="button"
                    onClick={() =>
                      onChangeLocation({
                        bookId: activeLocation.bookId,
                        chapter: activeLocation.chapter,
                      })
                    }
                    className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#9A6A1E] hover:underline"
                  >
                    <span>Focused v.{activeLocation.verse}</span>
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* =============================================================== */}
          {/* 3. VERSE-BY-VERSE SCRIPTURE READER                              */}
          {/* =============================================================== */}
          {isLoadingBook ? (
            /* Refined Literary Parchment Skeleton */
            <div
              className="space-y-4 py-2"
              aria-busy="true"
              aria-label="Loading Scripture text"
            >
              {[95, 88, 92, 64, 96, 84, 90, 72, 94, 80].map((width, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="mt-2 h-3 w-4 shrink-0 animate-pulse rounded bg-[#E9E0CF]" />
                  <div className="flex-1 space-y-2">
                    <div
                      className="h-4 animate-pulse rounded bg-[#ECE3D3]"
                      style={{ width: `${width}%` }}
                    />
                    {idx % 2 === 0 && (
                      <div
                        className="h-4 animate-pulse rounded bg-[#F1EADF]"
                        style={{ width: `${Math.max(45, width - 26)}%` }}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : loadError ? (
            <div className="rounded-2xl border border-[#E5BFB5] bg-[#FDF3F0] p-6 text-center">
              <AlertCircle className="mx-auto h-7 w-7 text-[#A93A2B]" />
              <h3 className="mt-2 font-display text-[20px] font-semibold text-[#1F1C18]">
                Unable to load {currentBook.name} {activeLocation.chapter}
              </h3>
              <p className="mt-1 text-[13px] text-[#6E5C54]">{loadError}</p>
              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#D4A79A] bg-[#FCF9F2] px-3.5 py-1.5 text-[12.5px] font-semibold text-[#8A3022] transition hover:bg-[#F7E7E2]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Try Again</span>
              </button>
            </div>
          ) : chapterVerses.length === 0 ? (
            <div className="rounded-2xl border border-[#E3D9C6] bg-[#F8F3E8] p-6 text-center text-[13.5px] text-[#6E6354]">
              No verses found for {currentBook.name} chapter{' '}
              {activeLocation.chapter}.
            </div>
          ) : (
            <article className="space-y-0.5">
              {chapterVerses.map((v, idx) => {
                const isActiveVerse = activeLocation.verse === v.verse;
                const versePlaces = chapterGeo?.versePlacesMap[v.verse] ?? [];
                const segmented = segmentedByVerse.get(v.verse);
                const unmatchedPlaces = segmented?.unmatchedPlaces ?? [];
                const hasGeo = versePlaces.length > 0;

                // Collect unique archaeological discoveries linked to this verse (shown when active)
                const verseDiscoveryIds = isActiveVerse
                  ? Array.from(
                      new Set(
                        versePlaces.flatMap((vp) => {
                          const classified = classifyResolvedPlace(vp, crossRef);
                          return classified.discoveryIds;
                        }),
                      ),
                    ).filter((id) => Boolean(DISCOVERY_BY_ID[id]))
                  : [];

                const showMarginalia =
                  (isActiveVerse && hasGeo) ||
                  (showHighlights && unmatchedPlaces.length > 0);

                return (
                  <div
                    key={v.verse}
                    ref={(el) => {
                      if (el) {
                        verseRefs.current.set(v.verse, el);
                      } else {
                        verseRefs.current.delete(v.verse);
                      }
                    }}
                    onClick={() => handleVerseClick(v.verse)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.target !== e.currentTarget) return;
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleVerseClick(v.verse);
                      }
                    }}
                    aria-current={isActiveVerse ? 'location' : undefined}
                    className={`group relative cursor-pointer rounded-xl px-2.5 py-1.5 transition-all sm:px-3 ${
                      v.paragraphStart && idx > 0 ? 'mt-3.5' : ''
                    } ${
                      isActiveVerse
                        ? 'bg-[#FDF4DE] ring-1 ring-[#D4A742]/80 shadow-[0_3px_14px_rgba(180,126,24,0.10)]'
                        : 'hover:bg-[#F5EFE0]/75'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 sm:gap-3">
                      {/* Left gutter: verse number + subtle geo indicator dot */}
                      <div
                        className={`flex w-7 shrink-0 flex-col items-end select-none ${fontMeta.verseNumClass}`}
                      >
                        <span
                          className={`font-sans font-semibold tabular-nums leading-none transition ${
                            isActiveVerse
                              ? 'text-[#9C5C08]'
                              : 'text-[#A0927D] group-hover:text-[#6B5F4E]'
                          }`}
                        >
                          {v.verse}
                        </span>
                        {hasGeo && (
                          <span
                            title={`${versePlaces.length} biblical ${
                              versePlaces.length === 1 ? 'location' : 'locations'
                            } tagged to verse ${v.verse}`}
                            className={`mt-1.5 h-1.5 w-1.5 rounded-full transition ${
                              isActiveVerse
                                ? 'bg-[#B45309] scale-110'
                                : 'bg-[#C4A876]/75 group-hover:bg-[#B45309]'
                            }`}
                          />
                        )}
                      </div>

                      {/* Verse Text & Inline Interactive Locations */}
                      <div className="min-w-0 flex-1">
                        <p
                          className={`font-serif text-[#1F1C18] ${fontMeta.textClass}`}
                        >
                          {showHighlights &&
                          segmented &&
                          segmented.segments.length > 0
                            ? segmented.segments.map((seg, segIdx) => {
                                if (seg.kind === 'text') {
                                  return (
                                    <React.Fragment key={segIdx}>
                                      {seg.text}
                                    </React.Fragment>
                                  );
                                }

                                const classified = classifyResolvedPlace(
                                  seg.resolved,
                                  crossRef,
                                );
                                const tierStyle =
                                  INLINE_TIER_STYLES[classified.tier];
                                const isPlaceSelected =
                                  isClassifiedPlaceSelected(
                                    classified,
                                    seg.resolved.place.id,
                                    selectedEntity,
                                    crossRef,
                                  );

                                return (
                                  <button
                                    key={`${seg.resolved.place.id}-${segIdx}`}
                                    type="button"
                                    onClick={(e) =>
                                      handleInlinePlaceClick(e, seg.resolved)
                                    }
                                    title={classified.tooltip}
                                    className={`inline cursor-pointer rounded-[4px] px-1 py-[0.5px] font-serif font-medium transition ${tierStyle.base} ${
                                      isPlaceSelected ? tierStyle.active : ''
                                    }`}
                                  >
                                    <span
                                      aria-hidden="true"
                                      className={`mr-1 inline-block h-[5px] w-[5px] -translate-y-[1.5px] rounded-full align-middle ${tierStyle.dot}`}
                                    />
                                    {seg.text}
                                  </button>
                                );
                              })
                            : v.text}
                        </p>

                        {/* Verse Marginalia / Location Footnote Chips */}
                        {showMarginalia && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className={`mt-2 flex flex-wrap items-center gap-1.5 ${
                              isActiveVerse
                                ? 'border-t border-[#EAD8AE] pt-2'
                                : 'pt-0.5'
                            }`}
                          >
                            <span className="text-[10px] font-bold tracking-[0.09em] text-[#8D7C62] uppercase">
                              {isActiveVerse ? 'Verse Geography' : 'Referenced'}
                            </span>

                            {(isActiveVerse ? versePlaces : unmatchedPlaces).map(
                              (vp) => {
                                const classified = classifyResolvedPlace(
                                  vp,
                                  crossRef,
                                );
                                const tierStyle =
                                  INLINE_TIER_STYLES[classified.tier];
                                const displayName = formatPlaceDisplayName(
                                  vp.place,
                                );
                                const isSelected = isClassifiedPlaceSelected(
                                  classified,
                                  vp.place.id,
                                  selectedEntity,
                                  crossRef,
                                );
                                return (
                                  <button
                                    key={vp.place.id}
                                    type="button"
                                    title={classified.tooltip}
                                    onClick={(e) =>
                                      handleInlinePlaceClick(e, vp)
                                    }
                                    className={`inline-flex items-center gap-1 rounded-full border border-[#DFD2B8] bg-[#FCF9F2] px-2 py-0.5 text-[11px] font-medium text-[#2F2921] transition hover:border-[#BA9B62] hover:bg-[#F5EBD6] ${
                                      isSelected
                                        ? 'ring-2 ring-[#B45309]/70'
                                        : ''
                                    }`}
                                  >
                                    <span
                                      className={`h-1.5 w-1.5 rounded-full ${tierStyle.dot}`}
                                    />
                                    <span>{displayName}</span>
                                    {classified.tier === 'seven-church' && (
                                      <span className="text-[9.5px] font-bold text-[#A55A0C]">
                                        7C
                                      </span>
                                    )}
                                    {classified.tier === 'church' && (
                                      <span className="text-[9.5px] font-semibold text-[#9C3B24]">
                                        Church
                                      </span>
                                    )}
                                  </button>
                                );
                              },
                            )}

                            {/* Linked Archaeological Discoveries for the Active Verse */}
                            {isActiveVerse &&
                              verseDiscoveryIds.map((discId) => {
                                const disc = DISCOVERY_BY_ID[discId];
                                if (!disc) return null;
                                const styles = getDiscoveryChipClasses(
                                  disc.category,
                                );
                                const CatIcon = getDiscoveryCategoryIcon(
                                  disc.category,
                                );
                                const isSelected =
                                  selectedEntity?.type === 'discovery' &&
                                  selectedEntity.id === disc.id;
                                return (
                                  <button
                                    key={disc.id}
                                    type="button"
                                    title={`${disc.title} (${disc.dateCreated}) — inspect archaeological find`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onSelectEntity({
                                        type: 'discovery',
                                        id: disc.id,
                                      });
                                      onFocusOnMap(disc.lat, disc.lng, 9);
                                    }}
                                    className={`inline-flex max-w-[260px] items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium transition ${styles.chip} ${
                                      isSelected
                                        ? 'ring-2 ring-[#0F766E]/75'
                                        : ''
                                    }`}
                                  >
                                    <CatIcon className="h-3 w-3 shrink-0" />
                                    <span className="truncate">
                                      {disc.title}
                                    </span>
                                  </button>
                                );
                              })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </article>
          )}

          {/* =============================================================== */}
          {/* 4. CHAPTER FOOTER NAVIGATION & ATTRIBUTION                      */}
          {/* =============================================================== */}
          <footer className="mt-10 border-t border-[#E4DAC7] pt-6">
            {/* Inline Geo Color Legend */}
            {showHighlights && (
              <div className="mb-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-[#7A6F5F]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#B45309]" />
                  <span>Seven Churches</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#A64B2A]" />
                  <span>Biblical Churches</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#0F766E]" />
                  <span>Archaeology</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#2B5B9A]" />
                  <span>Biblical Places</span>
                </span>
              </div>
            )}

            {/* Prev / Next Chapter Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                {prevChapterLoc ? (
                  <button
                    type="button"
                    onClick={() => handleNavigate(prevChapterLoc)}
                    className="flex w-full items-center gap-2 rounded-xl border border-[#DFD5C3] bg-[#FAF6EC] px-3.5 py-2.5 text-left transition hover:border-[#C8B288] hover:bg-[#F3EBD8]"
                  >
                    <ChevronLeft className="h-4 w-4 shrink-0 text-[#8B7D68]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold tracking-wider text-[#8C7F6B] uppercase">
                        Previous
                      </div>
                      <div className="truncate text-[13px] font-semibold text-[#1F1C18]">
                        {BIBLE_BOOK_BY_ID[prevChapterLoc.bookId]?.name}{' '}
                        {prevChapterLoc.chapter}
                      </div>
                    </div>
                  </button>
                ) : (
                  <div />
                )}
              </div>

              <div>
                {nextChapterLoc ? (
                  <button
                    type="button"
                    onClick={() => handleNavigate(nextChapterLoc)}
                    className="flex w-full items-center justify-end gap-2 rounded-xl border border-[#DFD5C3] bg-[#FAF6EC] px-3.5 py-2.5 text-right transition hover:border-[#C8B288] hover:bg-[#F3EBD8]"
                  >
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold tracking-wider text-[#8C7F6B] uppercase">
                        Next
                      </div>
                      <div className="truncate text-[13px] font-semibold text-[#1F1C18]">
                        {BIBLE_BOOK_BY_ID[nextChapterLoc.bookId]?.name}{' '}
                        {nextChapterLoc.chapter}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#8B7D68]" />
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </div>

            {/* Translation & OpenBible Attribution */}
            <p className="mt-5 text-center text-[11.5px] text-[#8A7E6D]">
              World English Bible (Public Domain) • Place Coordinates via
              OpenBible.info
            </p>
          </footer>
        </div>
      </div>
    </section>
  );
};

export default BibleReader;
