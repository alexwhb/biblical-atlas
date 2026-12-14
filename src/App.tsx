import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Church as ChurchIcon,
  Compass,
  GripVertical,
  Landmark,
  Map as MapIcon,
  Search,
} from 'lucide-react';
import type {
  ActiveScriptureLocation,
  AppViewMode,
  ArchaeologicalDiscovery,
  BookGeoIndex,
  Church,
  GeocodedPlace,
  MapBasemap,
  MapLayerState,
  SelectedEntity,
} from './types/atlas';
import { BIBLE_BOOK_BY_ID, getBookMeta } from './data/bibleBooks';
import { CHURCHES, CHURCH_BY_ID } from './data/churches';
import { ARCHAEOLOGICAL_DISCOVERIES, DISCOVERY_BY_ID } from './data/archaeology';
import { BIBLICAL_ROUTES, ROUTE_BY_ID } from './data/routes';
import { BOOK_GEO_CONTEXTS } from './data/bookContexts';
import {
  getCachedBookGeoIndex,
  loadAllGeocodedPlaces,
  loadBookGeoIndex,
} from './lib/dataLoader';
import {
  buildChapterGeoSummary,
  buildPlaceCrossReference,
  type ChapterGeoSummary,
  type PlaceCrossReference,
  type ResolvedVersePlace,
} from './lib/scriptureGeo';
import {
  AtlasMap,
  type AtlasMapProps,
  type ScriptureMapPin,
} from './components/AtlasMap';
import { BibleReader } from './components/BibleReader';
import { DetailInspector } from './components/DetailInspector';
import { SearchCommand } from './components/SearchCommand';
import { ChurchesView } from './components/ChurchesView';
import { ArchaeologyView } from './components/ArchaeologyView';

type FocusTarget = NonNullable<AtlasMapProps['focusTarget']>;
type MobileStudyPane = 'map' | 'reader';

interface ActiveVerseHighlight {
  bookId: string;
  chapter: number;
  verse: number;
  places: ResolvedVersePlace[];
}

const DEFAULT_LOCATION: ActiveScriptureLocation = {
  bookId: 'revelation',
  chapter: 2,
};

const DEFAULT_LAYERS: MapLayerState = {
  showSevenChurches: true,
  showOtherChurches: true,
  showExcavations: true,
  showInscriptions: true,
  showManuscripts: true,
  showArtifacts: true,
  showScripturePlaces: true,
  showChapterTrail: true,
  activeRouteIds: ['revelation-seven-churches'],
  eraFilter: 'all',
};

const MIN_SPLIT_PERCENT = 32;
const MAX_SPLIT_PERCENT = 68;
const DEFAULT_SPLIT_PERCENT = 52;

const DISCOVERY_LAYER_KEY: Record<
  ArchaeologicalDiscovery['category'],
  'showExcavations' | 'showInscriptions' | 'showManuscripts' | 'showArtifacts'
> = {
  excavation: 'showExcavations',
  inscription: 'showInscriptions',
  manuscript: 'showManuscripts',
  artifact: 'showArtifacts',
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function formatPassageLabel(location: ActiveScriptureLocation): string {
  const meta = getBookMeta(location.bookId);
  const bookLabel = meta?.abbr ?? location.bookId;
  return location.verse
    ? `${bookLabel} ${location.chapter}:${location.verse}`
    : `${bookLabel} ${location.chapter}`;
}

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return true;
    }
    return window.matchMedia('(min-width: 1024px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia('(min-width: 1024px)');
    const handleChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
    };
    setIsDesktop(mql.matches);
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  return isDesktop;
}

function getIsMac(): boolean {
  if (typeof navigator === 'undefined') return true;
  const platform = navigator.platform || navigator.userAgent || '';
  return /Mac|iPhone|iPad|iPod/i.test(platform);
}

function extractUniqueCoords(coords: [number, number][]): [number, number][] {
  const unique: [number, number][] = [];
  for (let i = 0; i < coords.length; i += 1) {
    const [lat, lng] = coords[i];
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;
    const exists = unique.some(
      ([uLat, uLng]) => Math.abs(uLat - lat) < 0.0005 && Math.abs(uLng - lng) < 0.0005,
    );
    if (!exists) {
      unique.push([lat, lng]);
    }
  }
  return unique;
}

export function App() {
  const isDesktop = useIsDesktop();
  const isMac = useMemo(() => getIsMac(), []);

  // Primary navigation & workspace state
  const [viewMode, setViewMode] = useState<AppViewMode>('study');
  const [activeLocation, setActiveLocation] =
    useState<ActiveScriptureLocation>(DEFAULT_LOCATION);
  const [layers, setLayers] = useState<MapLayerState>(DEFAULT_LAYERS);
  const [basemap, setBasemap] = useState<MapBasemap>('atlas');
  const [selectedEntity, setSelectedEntity] = useState<SelectedEntity>(null);
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Split study layout state
  const [splitPercent, setSplitPercent] = useState<number>(DEFAULT_SPLIT_PERCENT);
  const [isResizing, setIsResizing] = useState<boolean>(false);
  const [mobileStudyPane, setMobileStudyPane] = useState<MobileStudyPane>('map');

  // Geocoded place dataset & per-book verse-to-place index
  const [places, setPlaces] = useState<GeocodedPlace[]>([]);
  const [placesById, setPlacesById] = useState<Record<string, GeocodedPlace>>({});
  const [placesLoaded, setPlacesLoaded] = useState<boolean>(false);
  const [bookGeoState, setBookGeoState] = useState<{
    bookId: string;
    index: BookGeoIndex;
  } | null>(() => {
    const cached = getCachedBookGeoIndex(DEFAULT_LOCATION.bookId);
    return cached ? { bookId: DEFAULT_LOCATION.bookId, index: cached } : null;
  });

  // Elevated verse highlight when user clicks a specific verse in BibleReader
  const [activeVerseHighlight, setActiveVerseHighlight] =
    useState<ActiveVerseHighlight | null>(null);

  // Refs for stable callbacks & avoiding stale auto-fit triggers
  const focusNonceRef = useRef<number>(0);
  const layersRef = useRef<MapLayerState>(layers);
  layersRef.current = layers;
  const lastAutoFittedChapterKeyRef = useRef<string | null>(null);
  const splitContainerRef = useRef<HTMLDivElement | null>(null);

  const nextFocusNonce = useCallback(() => {
    focusNonceRef.current += 1;
    return focusNonceRef.current;
  }, []);

  // Load all 1,335 geocoded biblical places once on mount
  useEffect(() => {
    let cancelled = false;
    loadAllGeocodedPlaces().then((store) => {
      if (cancelled) return;
      setPlaces(store.places);
      setPlacesById(store.byId);
      setPlacesLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Load per-book verse-to-place geo index whenever activeLocation.bookId changes
  useEffect(() => {
    const bookId = activeLocation.bookId;
    const cached = getCachedBookGeoIndex(bookId);
    if (cached) {
      setBookGeoState({ bookId, index: cached });
      return;
    }

    let cancelled = false;
    loadBookGeoIndex(bookId).then((index) => {
      if (cancelled) return;
      setBookGeoState({ bookId, index });
    });
    return () => {
      cancelled = true;
    };
  }, [activeLocation.bookId]);

  // Global Cmd+K / Ctrl+K shortcut for SearchCommand
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Desktop split-pane drag resizing
  useEffect(() => {
    if (!isResizing) return;

    const previousCursor = document.body.style.cursor;
    const previousUserSelect = document.body.style.userSelect;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const handlePointerMove = (event: PointerEvent) => {
      const container = splitContainerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0) return;
      const rawPercent = ((event.clientX - rect.left) / rect.width) * 100;
      setSplitPercent(clamp(rawPercent, MIN_SPLIT_PERCENT, MAX_SPLIT_PERCENT));
    };

    const handlePointerUp = () => {
      setIsResizing(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      document.body.style.cursor = previousCursor;
      document.body.style.userSelect = previousUserSelect;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [isResizing]);

  // Cross-reference between geocoded places, 50 churches, and 54 discoveries
  const crossRef: PlaceCrossReference = useMemo(
    () => buildPlaceCrossReference(places, CHURCHES, ARCHAEOLOGICAL_DISCOVERIES),
    [places],
  );

  // Only pass the geo index when it matches the currently active book
  const activeBookGeoIndex: BookGeoIndex | null = useMemo(() => {
    if (bookGeoState?.bookId === activeLocation.bookId) {
      return bookGeoState.index;
    }
    return getCachedBookGeoIndex(activeLocation.bookId) ?? null;
  }, [bookGeoState, activeLocation.bookId]);

  const isChapterGeoReady = placesLoaded && activeBookGeoIndex !== null;

  // Build chapter-level + verse-level geographic summary for active passage
  const chapterGeo: ChapterGeoSummary | null = useMemo(() => {
    return buildChapterGeoSummary({
      bookId: activeLocation.bookId,
      chapter: activeLocation.chapter,
      bookContext: BOOK_GEO_CONTEXTS[activeLocation.bookId] ?? null,
      bookGeoIndex: activeBookGeoIndex,
      placesById,
      churches: CHURCHES,
      discoveries: ARCHAEOLOGICAL_DISCOVERIES,
      crossRef,
    });
  }, [
    activeLocation.bookId,
    activeLocation.chapter,
    activeBookGeoIndex,
    placesById,
    crossRef,
  ]);

  // Verse highlight is only active while still viewing that same book & chapter
  const currentVerseHighlight = useMemo(() => {
    if (
      !activeVerseHighlight ||
      activeVerseHighlight.bookId !== activeLocation.bookId ||
      activeVerseHighlight.chapter !== activeLocation.chapter
    ) {
      return null;
    }
    return activeVerseHighlight;
  }, [activeVerseHighlight, activeLocation.bookId, activeLocation.chapter]);

  // Effective map pins: chapterGeo.mapPins + elevated verse pins + selected searched place pin
  const effectiveScripturePins: ScriptureMapPin[] = useMemo(() => {
    const basePins: ScriptureMapPin[] = chapterGeo ? [...chapterGeo.mapPins] : [];
    const existingPlaceIds = new Set<string>();
    const existingPinIds = new Set<string>();

    for (let i = 0; i < basePins.length; i += 1) {
      const pin = basePins[i];
      existingPinIds.add(pin.id);
      if (pin.placeId) existingPlaceIds.add(pin.placeId);
    }

    if (currentVerseHighlight) {
      for (let i = 0; i < currentVerseHighlight.places.length; i += 1) {
        const resolved = currentVerseHighlight.places[i];
        const place = resolved.place;
        if (existingPlaceIds.has(place.id)) continue;

        existingPlaceIds.add(place.id);
        basePins.push({
          id: `verse:${currentVerseHighlight.verse}:${place.id}`,
          name: place.name.replace(/\s+\d+$/, '').trim(),
          modernName: place.modernName,
          lat: place.lat,
          lng: place.lng,
          role: 'verse',
          verseNumbers: [currentVerseHighlight.verse],
          churchId: resolved.churchId,
          discoveryIds: resolved.discoveryIds,
          placeId: place.id,
        });
      }
    }

    // Ensure any geocoded place chosen via Global Search (even outside current chapter) renders on the map
    if (selectedEntity?.type === 'place') {
      const selectedPlace = placesById[selectedEntity.id];
      if (
        selectedPlace &&
        !existingPlaceIds.has(selectedPlace.id) &&
        !existingPinIds.has(selectedPlace.id)
      ) {
        basePins.push({
          id: selectedPlace.id,
          name: selectedPlace.name.replace(/\s+\d+$/, '').trim(),
          modernName: selectedPlace.modernName,
          lat: selectedPlace.lat,
          lng: selectedPlace.lng,
          role: 'verse',
          churchId: crossRef.placeToChurchId[selectedPlace.id],
          discoveryIds: crossRef.placeToDiscoveryIds[selectedPlace.id] ?? [],
          placeId: selectedPlace.id,
        });
      }
    }

    return basePins;
  }, [chapterGeo, currentVerseHighlight, selectedEntity, placesById, crossRef]);

  // Effective highlighted church & discovery IDs (chapter + active verse)
  const effectiveHighlightedChurchIds = useMemo(() => {
    const ids = new Set<string>(chapterGeo?.linkedChurchIds ?? []);
    if (currentVerseHighlight) {
      for (const resolved of currentVerseHighlight.places) {
        if (resolved.churchId) ids.add(resolved.churchId);
      }
    }
    return Array.from(ids);
  }, [chapterGeo, currentVerseHighlight]);

  const effectiveHighlightedDiscoveryIds = useMemo(() => {
    const ids = new Set<string>(chapterGeo?.linkedDiscoveryIds ?? []);
    if (currentVerseHighlight) {
      for (const resolved of currentVerseHighlight.places) {
        for (const dId of resolved.discoveryIds) {
          ids.add(dId);
        }
      }
    }
    return Array.from(ids);
  }, [chapterGeo, currentVerseHighlight]);

  // Enrich placesById with synthetic fallbacks for curated chapter/book context pins lacking an OpenBible placeId
  const inspectorPlacesById = useMemo(() => {
    if (!chapterGeo || chapterGeo.mapPins.length === 0) return placesById;

    let extra: Record<string, GeocodedPlace> | null = null;
    const bookMeta = getBookMeta(chapterGeo.bookId);

    for (const pin of chapterGeo.mapPins) {
      if (pin.placeId || pin.churchId || placesById[pin.id]) continue;
      if (!extra) {
        extra = { ...placesById };
      }
      const roleLabel =
        pin.role === 'written-from'
          ? 'written-from provenance'
          : pin.role === 'destination'
            ? 'letter destination'
            : 'chapter setting';
      const sampleVerses =
        bookMeta && pin.verseNumbers
          ? pin.verseNumbers.map((v) => `${bookMeta.osis}.${chapterGeo.chapter}.${v}`)
          : [];
      extra[pin.id] = {
        id: pin.id,
        name: pin.name,
        slug: pin.id,
        types: [roleLabel],
        lat: pin.lat,
        lng: pin.lng,
        modernName: pin.modernName ?? '',
        score: 900,
        aliases: [],
        verseCount: sampleVerses.length,
        sampleVerses,
      };
    }

    return extra ?? placesById;
  }, [chapterGeo, placesById]);

  // Camera movement primitives
  const focusOnMap = useCallback(
    (lat: number, lng: number, zoom = 8, ensureMapVisible = false) => {
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
      setFocusTarget({
        lat,
        lng,
        zoom,
        nonce: nextFocusNonce(),
      });
      if (ensureMapVisible) {
        setViewMode((prev) => (prev === 'study' ? 'study' : 'map'));
        setMobileStudyPane('map');
      }
    },
    [nextFocusNonce],
  );

  const fitCoordsOnMap = useCallback(
    (rawCoords: [number, number][], zoom?: number, ensureMapVisible = false) => {
      const coords = extractUniqueCoords(rawCoords);
      if (coords.length === 0) return;

      if (coords.length === 1) {
        setFocusTarget({
          lat: coords[0][0],
          lng: coords[0][1],
          zoom: zoom ?? 8,
          nonce: nextFocusNonce(),
        });
      } else {
        setFocusTarget({
          bounds: coords,
          zoom,
          nonce: nextFocusNonce(),
        });
      }

      if (ensureMapVisible) {
        setViewMode((prev) => (prev === 'study' ? 'study' : 'map'));
        setMobileStudyPane('map');
      }
    },
    [nextFocusNonce],
  );

  const computeChapterCoords = useCallback(
    (summary: ChapterGeoSummary | null): [number, number][] => {
      if (!summary) return [];
      const coords: [number, number][] = [];

      for (const pin of summary.mapPins) {
        if (Number.isFinite(pin.lat) && Number.isFinite(pin.lng)) {
          coords.push([pin.lat, pin.lng]);
        }
      }
      for (const pt of summary.chapterTrail) {
        if (Number.isFinite(pt.lat) && Number.isFinite(pt.lng)) {
          coords.push([pt.lat, pt.lng]);
        }
      }

      // Fallback to linked churches/discoveries if a chapter has no explicit mapPins/trail
      if (coords.length === 0) {
        for (const churchId of summary.linkedChurchIds) {
          const church = CHURCH_BY_ID[churchId];
          if (church) coords.push([church.lat, church.lng]);
        }
      }
      if (coords.length === 0) {
        for (const discoveryId of summary.linkedDiscoveryIds) {
          const discovery = DISCOVERY_BY_ID[discoveryId];
          if (discovery) coords.push([discovery.lat, discovery.lng]);
        }
      }

      return extractUniqueCoords(coords);
    },
    [],
  );

  const fitChapterOnMap = useCallback(
    (summary: ChapterGeoSummary | null = chapterGeo, switchMobileToMap = false) => {
      const coords = computeChapterCoords(summary);
      if (coords.length === 0) return;

      if (coords.length === 1) {
        setFocusTarget({
          lat: coords[0][0],
          lng: coords[0][1],
          zoom: 8,
          nonce: nextFocusNonce(),
        });
      } else {
        setFocusTarget({
          bounds: coords,
          nonce: nextFocusNonce(),
        });
      }

      if (switchMobileToMap) {
        setMobileStudyPane('map');
      }
    },
    [chapterGeo, computeChapterCoords, nextFocusNonce],
  );

  // Smoothly auto-fit map whenever active chapter changes in 'study' view once geo data is loaded
  useEffect(() => {
    if (viewMode !== 'study' || !isChapterGeoReady || !chapterGeo) return;
    const chapterKey = `${activeLocation.bookId}:${activeLocation.chapter}`;
    if (lastAutoFittedChapterKeyRef.current === chapterKey) return;

    lastAutoFittedChapterKeyRef.current = chapterKey;
    fitChapterOnMap(chapterGeo, false);
  }, [
    viewMode,
    isChapterGeoReady,
    chapterGeo,
    activeLocation.bookId,
    activeLocation.chapter,
    fitChapterOnMap,
  ]);

  // Bidirectional navigation & interaction handlers
  const handleChangeLocation = useCallback((next: ActiveScriptureLocation) => {
    const bookMeta = BIBLE_BOOK_BY_ID[next.bookId];
    const clampedChapter = bookMeta
      ? clamp(next.chapter, 1, bookMeta.chapters)
      : Math.max(1, next.chapter);
    const normalized: ActiveScriptureLocation = {
      bookId: next.bookId,
      chapter: clampedChapter,
      verse: next.verse,
    };

    setActiveLocation((prev) => {
      if (prev.bookId !== normalized.bookId || prev.chapter !== normalized.chapter) {
        setActiveVerseHighlight(null);
      }
      return normalized;
    });
  }, []);

  const handleActivateVerseLocations = useCallback(
    (verse: number, resolvedPlaces: ResolvedVersePlace[]) => {
      setActiveVerseHighlight({
        bookId: activeLocation.bookId,
        chapter: activeLocation.chapter,
        verse,
        places: resolvedPlaces,
      });

      if (resolvedPlaces.length === 0) return;
      if (resolvedPlaces.length === 1) {
        const { lat, lng } = resolvedPlaces[0].place;
        focusOnMap(lat, lng, 8, false);
        return;
      }

      const coords: [number, number][] = resolvedPlaces.map((item) => [
        item.place.lat,
        item.place.lng,
      ]);
      fitCoordsOnMap(coords, 9, false);
    },
    [activeLocation.bookId, activeLocation.chapter, focusOnMap, fitCoordsOnMap],
  );

  const handleJumpToScripture = useCallback(
    (ref: { bookId: string; chapter: number; verse?: number }) => {
      const bookMeta = BIBLE_BOOK_BY_ID[ref.bookId];
      const clampedChapter = bookMeta
        ? clamp(ref.chapter, 1, bookMeta.chapters)
        : Math.max(1, ref.chapter);
      const nextLoc: ActiveScriptureLocation = {
        bookId: ref.bookId,
        chapter: clampedChapter,
        verse: ref.verse,
      };

      const isSameChapter =
        activeLocation.bookId === nextLoc.bookId &&
        activeLocation.chapter === nextLoc.chapter;

      if (!isSameChapter) {
        setActiveVerseHighlight(null);
      }

      setActiveLocation(nextLoc);
      setViewMode('study');
      setMobileStudyPane('reader');
      setIsSearchOpen(false);
      // Close DetailInspector so the right-side BibleReader is never obstructed
      setSelectedEntity(null);

      // If jumping to a verse inside the already-active chapter, sync map immediately
      if (isSameChapter) {
        const versePlaces =
          nextLoc.verse && chapterGeo
            ? chapterGeo.versePlacesMap[nextLoc.verse]
            : undefined;
        if (versePlaces && versePlaces.length > 0 && nextLoc.verse) {
          setActiveVerseHighlight({
            bookId: nextLoc.bookId,
            chapter: nextLoc.chapter,
            verse: nextLoc.verse,
            places: versePlaces,
          });
          if (versePlaces.length === 1) {
            focusOnMap(versePlaces[0].place.lat, versePlaces[0].place.lng, 8, false);
          } else {
            fitCoordsOnMap(
              versePlaces.map((p) => [p.place.lat, p.place.lng]),
              9,
              false,
            );
          }
        } else {
          fitChapterOnMap(chapterGeo, false);
        }
      }
    },
    [
      activeLocation.bookId,
      activeLocation.chapter,
      chapterGeo,
      focusOnMap,
      fitCoordsOnMap,
      fitChapterOnMap,
    ],
  );

  const handleViewChurchOnMap = useCallback(
    (church: Church) => {
      setSelectedEntity({ type: 'church', id: church.id });
      setLayers((prev) => {
        const isSeven = church.group === 'seven-churches';
        const needsSeven = isSeven && !prev.showSevenChurches;
        const needsOther = !isSeven && !prev.showOtherChurches;
        const needsEraReset =
          prev.eraFilter !== 'all' &&
          prev.eraFilter !== 'apostolic-churches' &&
          prev.eraFilter !== 'early-christian';

        if (!needsSeven && !needsOther && !needsEraReset) return prev;
        return {
          ...prev,
          showSevenChurches: isSeven ? true : prev.showSevenChurches,
          showOtherChurches: !isSeven ? true : prev.showOtherChurches,
          eraFilter: needsEraReset ? 'all' : prev.eraFilter,
        };
      });
      setViewMode((prev) => (prev === 'study' ? 'study' : 'map'));
      setMobileStudyPane('map');
      focusOnMap(church.lat, church.lng, 8, false);
    },
    [focusOnMap],
  );

  const handleViewDiscoveryOnMap = useCallback(
    (discovery: ArchaeologicalDiscovery) => {
      setSelectedEntity({ type: 'discovery', id: discovery.id });
      setLayers((prev) => {
        const layerKey = DISCOVERY_LAYER_KEY[discovery.category];
        const needsLayer = !prev[layerKey];
        const needsEraReset =
          prev.eraFilter !== 'all' && prev.eraFilter !== discovery.era;

        if (!needsLayer && !needsEraReset) return prev;
        return {
          ...prev,
          [layerKey]: true,
          eraFilter: needsEraReset ? 'all' : prev.eraFilter,
        };
      });
      setViewMode((prev) => (prev === 'study' ? 'study' : 'map'));
      setMobileStudyPane('map');
      focusOnMap(discovery.lat, discovery.lng, 8, false);
    },
    [focusOnMap],
  );

  const handleToggleRoute = useCallback(
    (routeId: string) => {
      const current = layersRef.current;
      const isCurrentlyActive = current.activeRouteIds.includes(routeId);

      if (isCurrentlyActive) {
        setLayers({
          ...current,
          activeRouteIds: current.activeRouteIds.filter((id) => id !== routeId),
        });
        return;
      }

      setLayers({
        ...current,
        activeRouteIds: [...current.activeRouteIds, routeId],
      });

      const route = ROUTE_BY_ID[routeId];
      if (route && route.stops.length > 0) {
        const coords: [number, number][] = route.stops.map((stop) => [
          stop.lat,
          stop.lng,
        ]);
        fitCoordsOnMap(coords, 8, true);
      }
    },
    [fitCoordsOnMap],
  );

  const handleChangeLayers = useCallback(
    (next: MapLayerState) => {
      const prevRouteSet = new Set(layersRef.current.activeRouteIds);
      const newlyAddedRouteIds = next.activeRouteIds.filter(
        (id) => !prevRouteSet.has(id),
      );
      setLayers(next);

      // When a user turns ON a route from AtlasMap's Layers popover, smoothly frame it
      if (newlyAddedRouteIds.length === 1) {
        const route = ROUTE_BY_ID[newlyAddedRouteIds[0]];
        if (route && route.stops.length > 0) {
          fitCoordsOnMap(
            route.stops.map((stop) => [stop.lat, stop.lng]),
            8,
            false,
          );
        }
      }
    },
    [fitCoordsOnMap],
  );

  const handleToggleChapterTrail = useCallback(() => {
    setLayers((prev) => ({
      ...prev,
      showChapterTrail: !prev.showChapterTrail,
    }));
  }, []);

  const handleToggleScripturePlaces = useCallback(() => {
    setLayers((prev) => ({
      ...prev,
      showScripturePlaces: !prev.showScripturePlaces,
    }));
  }, []);

  const handleReaderFocusOnMap = useCallback(
    (lat: number, lng: number, zoom?: number) => {
      focusOnMap(lat, lng, zoom ?? 8, false);
    },
    [focusOnMap],
  );

  const handleInspectorFocusOnMap = useCallback(
    (lat: number, lng: number, zoom?: number) => {
      focusOnMap(lat, lng, zoom ?? 9, true);
    },
    [focusOnMap],
  );

  const handleSearchFocusOnMap = useCallback(
    (lat: number, lng: number, zoom?: number) => {
      focusOnMap(lat, lng, zoom ?? 9, true);
    },
    [focusOnMap],
  );

  const handleFitChapterButton = useCallback(() => {
    fitChapterOnMap(chapterGeo, true);
  }, [fitChapterOnMap, chapterGeo]);

  // Re-trigger active focusTarget after mobile map pane becomes visible so Leaflet flies with updated bounds
  const prevMapVisibleRef = useRef<boolean>(true);
  useEffect(() => {
    const isMapVisible =
      viewMode === 'map' ||
      (viewMode === 'study' && (isDesktop || mobileStudyPane === 'map'));
    const wasMapVisible = prevMapVisibleRef.current;
    prevMapVisibleRef.current = isMapVisible;

    if (!wasMapVisible && isMapVisible && !isDesktop && viewMode === 'study') {
      let innerRaf: number | null = null;
      const outerRaf = requestAnimationFrame(() => {
        innerRaf = requestAnimationFrame(() => {
          setFocusTarget((prev) => {
            if (prev) {
              return { ...prev, nonce: nextFocusNonce() };
            }
            const coords = computeChapterCoords(chapterGeo);
            if (coords.length === 1) {
              return {
                lat: coords[0][0],
                lng: coords[0][1],
                zoom: 8,
                nonce: nextFocusNonce(),
              };
            }
            if (coords.length >= 2) {
              return { bounds: coords, nonce: nextFocusNonce() };
            }
            return null;
          });
        });
      });
      return () => {
        cancelAnimationFrame(outerRaf);
        if (innerRaf !== null) cancelAnimationFrame(innerRaf);
      };
    }
  }, [
    viewMode,
    isDesktop,
    mobileStudyPane,
    chapterGeo,
    computeChapterCoords,
    nextFocusNonce,
  ]);

  const handleSwitchMobilePane = useCallback((pane: MobileStudyPane) => {
    setMobileStudyPane(pane);
  }, []);

  const handleDividerKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplitPercent((prev) => clamp(prev - 2, MIN_SPLIT_PERCENT, MAX_SPLIT_PERCENT));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplitPercent((prev) => clamp(prev + 2, MIN_SPLIT_PERCENT, MAX_SPLIT_PERCENT));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSplitPercent(50);
    }
  }, []);

  const activePassageLabel = useMemo(
    () => formatPassageLabel(activeLocation),
    [activeLocation],
  );

  const navItems: {
    id: AppViewMode;
    label: string;
    shortLabel: string;
    icon: React.ReactNode;
    count?: number;
  }[] = useMemo(
    () => [
      {
        id: 'study',
        label: 'Split Study',
        shortLabel: 'Study',
        icon: <BookOpen className="h-3.5 w-3.5" />,
      },
      {
        id: 'map',
        label: 'Atlas Map',
        shortLabel: 'Map',
        icon: <MapIcon className="h-3.5 w-3.5" />,
      },
      {
        id: 'churches',
        label: 'Churches',
        shortLabel: 'Churches',
        icon: <ChurchIcon className="h-3.5 w-3.5" />,
        count: CHURCHES.length,
      },
      {
        id: 'archaeology',
        label: 'Archaeology',
        shortLabel: 'Archaeology',
        icon: <Landmark className="h-3.5 w-3.5" />,
        count: ARCHAEOLOGICAL_DISCOVERIES.length,
      },
    ],
    [],
  );

  const isMapOrStudyView = viewMode === 'study' || viewMode === 'map';

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#F8F5EE] text-[#1F1C18]">
      {/* ====================================================================
          TOP NAVIGATION BAR (56px Archival Header)
         ==================================================================== */}
      <header className="relative z-[1050] flex h-14 shrink-0 items-center justify-between gap-2 border-b border-[#342D24] bg-[#1C1814] px-3 text-[#FAF6ED] shadow-[0_2px_14px_rgba(18,14,9,0.22)] sm:px-4">
        {/* Subtle antique-gold top hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, rgba(200,155,60,0.65) 0%, rgba(140,47,57,0.55) 45%, rgba(200,155,60,0.45) 100%)',
          }}
        />

        {/* Brand Mark */}
        <button
          type="button"
          onClick={() => {
            if (viewMode === 'study') {
              fitChapterOnMap(chapterGeo, false);
            } else {
              setViewMode('study');
            }
          }}
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-lg py-1 pr-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C89B3C]/60"
          title="Ecclesia Atlas — Return to Split Study"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#C89B3C]/45 bg-gradient-to-br from-[#2F271D] to-[#201B15] text-[#E2B75B] shadow-inner transition-colors group-hover:border-[#E2B75B]/75">
            <Compass className="h-[18px] w-[18px]" />
          </span>
          <div className="min-w-0 leading-none">
            <div className="font-display text-[20px] font-semibold tracking-tight text-[#FAF6ED] sm:text-[21px]">
              Ecclesia Atlas
            </div>
            <div className="mt-0.5 hidden text-[10.5px] font-medium tracking-[0.04em] text-[#B8AC99] xl:block">
              Biblical Churches, Archaeology &amp; Scripture
            </div>
          </div>
        </button>

        {/* 4 Primary Mode Tabs */}
        <nav
          aria-label="Primary Atlas Views"
          className="flex min-w-0 items-center gap-0.5 overflow-x-auto rounded-xl border border-[#322B22] bg-[#14110E]/85 p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {navItems.map((item) => {
            const isActive = viewMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewMode(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[12px] font-medium transition-all sm:px-3 sm:text-[12.5px] ${
                  isActive
                    ? 'bg-[#2C251C] text-[#FAF6ED] shadow-xs ring-1 ring-[#C89B3C]/45'
                    : 'text-[#BDB3A2] hover:bg-white/[0.06] hover:text-[#FAF6ED]'
                }`}
              >
                <span className={isActive ? 'text-[#E2B75B]' : 'text-[#9A8F7D]'}>
                  {item.icon}
                </span>
                <span className="hidden md:inline">{item.label}</span>
                <span className="md:hidden">{item.shortLabel}</span>
                {typeof item.count === 'number' && (
                  <span
                    className={`hidden rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none font-semibold sm:inline-flex ${
                      isActive
                        ? 'bg-[#C89B3C]/22 text-[#F2D28B]'
                        : 'bg-white/[0.07] text-[#A89E8E]'
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Active Passage Pill + Global Search */}
        <div className="flex shrink-0 items-center gap-2">
          {viewMode !== 'study' && (
            <button
              type="button"
              onClick={() => setViewMode('study')}
              title={`Return to Split Study reading ${activePassageLabel}`}
              className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-[#C89B3C]/40 bg-[#2C2419] px-2.5 py-1.5 text-[12px] font-medium text-[#F2DDA8] transition-colors hover:border-[#E2B75B]/70 hover:bg-[#382E20] md:inline-flex"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#E2B75B]" />
              <span className="whitespace-nowrap">{activePassageLabel}</span>
              <span className="text-[#C89B3C]/65">•</span>
              <span className="hidden text-[#FAF6ED]/90 lg:inline">Split Study</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Open global search (Command+K)"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#3A3228] bg-[#25201A] px-2.5 py-1.5 text-[12.5px] text-[#C6BBA9] transition-all hover:border-[#C89B3C]/55 hover:bg-[#2E2820] hover:text-[#FAF6ED] sm:px-3"
          >
            <Search className="h-3.5 w-3.5 shrink-0 text-[#C89B3C] transition-colors group-hover:text-[#E7C26B]" />
            <span className="hidden max-w-[230px] truncate lg:inline">
              Search churches, sites, places, verses…
            </span>
            <span className="hidden sm:inline lg:hidden">Search…</span>
            <kbd className="hidden rounded border border-[#463D31] bg-[#1A1612] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#B8AC99] sm:inline-flex">
              {isMac ? '⌘K' : 'Ctrl K'}
            </kbd>
          </button>
        </div>
      </header>

      {/* ====================================================================
          MAIN WORKSPACE
         ==================================================================== */}
      <main className="relative flex-1 min-h-0 overflow-hidden bg-[#F8F5EE]">
        {/* Split Study & Atlas Map share one live mounted AtlasMap for instant mode toggling */}
        {isMapOrStudyView && (
          <div className="flex h-full w-full flex-col overflow-hidden">
            {/* Mobile (< lg) Segmented Switcher inside Split Study */}
            {viewMode === 'study' && !isDesktop && (
              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#DFD5C3] bg-[#F3EDE0] px-3 py-2">
                <div
                  role="tablist"
                  aria-label="Study pane view"
                  className="grid w-full grid-cols-2 gap-1 rounded-xl border border-[#DFD5C3] bg-[#EAE2D2] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mobileStudyPane === 'map'}
                    onClick={() => handleSwitchMobilePane('map')}
                    className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition-all ${
                      mobileStudyPane === 'map'
                        ? 'bg-[#FCF9F2] text-[#1F1C18] shadow-xs ring-1 ring-[#D7CBB6]'
                        : 'text-[#6B6256] hover:text-[#1F1C18]'
                    }`}
                  >
                    <MapIcon className="h-3.5 w-3.5 text-[#B8860B]" />
                    <span>Map View</span>
                    {effectiveScripturePins.length > 0 && (
                      <span className="rounded-full bg-[#EFE9DC] px-1.5 py-0.5 font-mono text-[10px] text-[#6B6256]">
                        {effectiveScripturePins.length}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mobileStudyPane === 'reader'}
                    onClick={() => handleSwitchMobilePane('reader')}
                    className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition-all ${
                      mobileStudyPane === 'reader'
                        ? 'bg-[#FCF9F2] text-[#1F1C18] shadow-xs ring-1 ring-[#D7CBB6]'
                        : 'text-[#6B6256] hover:text-[#1F1C18]'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#8C2F39]" />
                    <span>Scripture Reader</span>
                    <span className="rounded-full bg-[#EFE9DC] px-1.5 py-0.5 text-[10px] font-medium text-[#6B6256]">
                      {activePassageLabel}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Split Container (Desktop side-by-side / Mobile single active pane) */}
            <div
              ref={splitContainerRef}
              className="relative flex flex-1 min-h-0 w-full flex-col lg:flex-row"
            >
              {/* LEFT / FULL MAP PANE */}
              <section
                aria-label="Interactive Biblical Atlas Map"
                style={
                  viewMode === 'study' && isDesktop
                    ? { width: `${splitPercent}%` }
                    : undefined
                }
                className={`isolate relative min-h-0 min-w-0 overflow-hidden ${
                  viewMode === 'map'
                    ? 'h-full w-full flex-1'
                    : isDesktop
                      ? 'h-full shrink-0'
                      : mobileStudyPane === 'map'
                        ? 'flex-1 w-full'
                        : 'hidden'
                } ${isResizing ? 'pointer-events-none' : ''}`}
              >
                <AtlasMap
                  churches={CHURCHES}
                  discoveries={ARCHAEOLOGICAL_DISCOVERIES}
                  routes={BIBLICAL_ROUTES}
                  layers={layers}
                  onChangeLayers={handleChangeLayers}
                  basemap={basemap}
                  onChangeBasemap={setBasemap}
                  selectedEntity={selectedEntity}
                  onSelectEntity={setSelectedEntity}
                  scripturePins={effectiveScripturePins}
                  chapterTrail={chapterGeo?.chapterTrail}
                  highlightedChurchIds={effectiveHighlightedChurchIds}
                  highlightedDiscoveryIds={effectiveHighlightedDiscoveryIds}
                  focusTarget={focusTarget}
                  compact={viewMode === 'study'}
                  onFitActiveScripture={handleFitChapterButton}
                />
              </section>

              {/* DESKTOP DRAGGABLE VERTICAL SPLITTER */}
              {viewMode === 'study' && isDesktop && (
                <div
                  role="separator"
                  aria-orientation="vertical"
                  aria-label="Resize map and Scripture reader panels"
                  aria-valuenow={Math.round(splitPercent)}
                  aria-valuemin={MIN_SPLIT_PERCENT}
                  aria-valuemax={MAX_SPLIT_PERCENT}
                  tabIndex={0}
                  title="Drag to resize panels · Double-click to reset 50/50"
                  onPointerDown={(event) => {
                    event.preventDefault();
                    setIsResizing(true);
                  }}
                  onDoubleClick={() => setSplitPercent(50)}
                  onKeyDown={handleDividerKeyDown}
                  className={`group relative z-20 flex w-2.5 shrink-0 cursor-col-resize items-center justify-center border-x transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B]/70 ${
                    isResizing
                      ? 'border-[#C89B3C] bg-[#EFE3C2]'
                      : 'border-[#DFD5C3] bg-[#F2ECE0] hover:border-[#C89B3C]/80 hover:bg-[#EFE5CE]'
                  }`}
                >
                  <span
                    className={`flex h-10 w-2 items-center justify-center rounded-full transition-colors ${
                      isResizing
                        ? 'text-[#8C5E08]'
                        : 'text-[#A09482] group-hover:text-[#8C5E08]'
                    }`}
                  >
                    <GripVertical className="h-4 w-4" />
                  </span>
                </div>
              )}

              {/* RIGHT BIBLE READER PANE (Split Study only) */}
              {viewMode === 'study' && (
                <section
                  aria-label="Synced Scripture Reader"
                  className={`min-h-0 min-w-0 overflow-hidden bg-[#FCF9F2] ${
                    isDesktop
                      ? 'h-full flex-1'
                      : mobileStudyPane === 'reader'
                        ? 'flex-1 w-full'
                        : 'hidden'
                  }`}
                >
                  <BibleReader
                    activeLocation={activeLocation}
                    onChangeLocation={handleChangeLocation}
                    chapterGeo={chapterGeo}
                    placesById={placesById}
                    crossRef={crossRef}
                    selectedEntity={selectedEntity}
                    onSelectEntity={setSelectedEntity}
                    onFocusOnMap={handleReaderFocusOnMap}
                    onFitChapterOnMap={handleFitChapterButton}
                    onActivateVerseLocations={handleActivateVerseLocations}
                    showChapterTrail={layers.showChapterTrail}
                    onToggleChapterTrail={handleToggleChapterTrail}
                    showScripturePlaces={layers.showScripturePlaces}
                    onToggleScripturePlaces={handleToggleScripturePlaces}
                  />
                </section>
              )}
            </div>
          </div>
        )}

        {/* CHURCHES DIRECTORY VIEW */}
        {viewMode === 'churches' && (
          <ChurchesView
            onSelectChurch={(churchId) =>
              setSelectedEntity({ type: 'church', id: churchId })
            }
            onViewOnMap={handleViewChurchOnMap}
            onReadScripture={handleJumpToScripture}
            onSelectDiscovery={(discoveryId) =>
              setSelectedEntity({ type: 'discovery', id: discoveryId })
            }
            selectedChurchId={
              selectedEntity?.type === 'church' ? selectedEntity.id : null
            }
          />
        )}

        {/* ARCHAEOLOGY EXPLORER & TIMELINE VIEW */}
        {viewMode === 'archaeology' && (
          <ArchaeologyView
            onSelectDiscovery={(discoveryId) =>
              setSelectedEntity({ type: 'discovery', id: discoveryId })
            }
            onViewOnMap={handleViewDiscoveryOnMap}
            onReadScripture={handleJumpToScripture}
            onSelectChurch={(churchId) =>
              setSelectedEntity({ type: 'church', id: churchId })
            }
            selectedDiscoveryId={
              selectedEntity?.type === 'discovery' ? selectedEntity.id : null
            }
          />
        )}
      </main>

      {/* ====================================================================
          SHARED DETAIL INSPECTOR DRAWER (Active Across All 4 Views)
         ==================================================================== */}
      <DetailInspector
        selectedEntity={selectedEntity}
        placesById={inspectorPlacesById}
        placeToChurchId={crossRef.placeToChurchId}
        placeToDiscoveryIds={crossRef.placeToDiscoveryIds}
        onClose={() => setSelectedEntity(null)}
        onSelectEntity={setSelectedEntity}
        onJumpToScripture={handleJumpToScripture}
        onFocusOnMap={handleInspectorFocusOnMap}
        onToggleRoute={handleToggleRoute}
        activeRouteIds={layers.activeRouteIds}
      />

      {/* ====================================================================
          GLOBAL COMMAND SEARCH MODAL (Cmd+K / Ctrl+K)
         ==================================================================== */}
      <SearchCommand
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        places={places}
        onSelectEntity={setSelectedEntity}
        onJumpToScripture={handleJumpToScripture}
        onFocusOnMap={handleSearchFocusOnMap}
      />
    </div>
  );
}

export default App;
