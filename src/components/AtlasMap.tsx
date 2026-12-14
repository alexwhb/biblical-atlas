import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Crosshair,
  Layers,
  Minus,
  Plus,
  RotateCcw,
  Route as RouteIcon,
  Sparkles,
  X,
} from 'lucide-react';
import type {
  ArchaeologicalDiscovery,
  BiblicalRoute,
  Church,
  DiscoveryCategory,
  HistoricalEra,
  MapBasemap,
  MapLayerState,
  SelectedEntity,
} from '../types/atlas';
import {
  BASEMAP_CONFIGS,
  MARKER_PALETTE,
  REGION_PRESETS,
  createChapterTrailStopIcon,
  createChurchIcon,
  createDiscoveryIcon,
  createRouteStopIcon,
  createScripturePlaceIcon,
  createSevenChurchIcon,
  getLegendSwatchSvg,
  type LegendSwatchKind,
  type ScripturePinRole,
} from '../lib/mapIcons';

export interface ScriptureMapPin {
  id: string;
  name: string;
  modernName?: string;
  lat: number;
  lng: number;
  role: 'verse' | 'chapter-setting' | 'destination' | 'written-from';
  verseNumbers?: number[];
  churchId?: string;
  discoveryIds?: string[];
  placeId?: string;
  note?: string;
}

export interface AtlasMapProps {
  churches: Church[];
  discoveries: ArchaeologicalDiscovery[];
  routes: BiblicalRoute[];
  layers: MapLayerState;
  onChangeLayers: (next: MapLayerState) => void;
  basemap: MapBasemap;
  onChangeBasemap: (next: MapBasemap) => void;
  selectedEntity: SelectedEntity;
  onSelectEntity: (entity: SelectedEntity) => void;
  /** Active locations from the current Bible chapter / verse */
  scripturePins: ScriptureMapPin[];
  /** Ordered trail of coordinates for narrative chapters (e.g. Acts 16) */
  chapterTrail?: { lat: number; lng: number; label: string; verse?: number }[];
  /** Highlighted church/discovery IDs linked to active chapter or verse */
  highlightedChurchIds?: string[];
  highlightedDiscoveryIds?: string[];
  /** Incrementing signal or target to fly/fit camera smoothly */
  focusTarget?: {
    lat?: number;
    lng?: number;
    zoom?: number;
    bounds?: [number, number][];
    nonce: number;
  } | null;
  /** Compact mode when inside split-screen study view */
  compact?: boolean;
  onFitActiveScripture?: () => void;
}

const DEFAULT_CENTER: [number, number] = [36.2, 27.5];
const DEFAULT_ZOOM = 5;

const ERA_OPTIONS: { id: HistoricalEra | 'all'; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'All Eras', shortLabel: 'All' },
  { id: 'old-testament', label: 'Old Testament', shortLabel: 'OT' },
  { id: 'second-temple-gospels', label: 'Gospels & 2nd Temple', shortLabel: 'Gospels' },
  { id: 'apostolic-churches', label: 'Apostolic Era', shortLabel: 'Apostolic' },
  { id: 'early-christian', label: 'Early Church', shortLabel: 'Early' },
];

const BASEMAP_ORDER: MapBasemap[] = ['atlas', 'terrain', 'satellite', 'clean'];

const LEGEND_ITEMS: { kind: LegendSwatchKind; label: string }[] = [
  { kind: 'seven-church', label: 'Seven Churches' },
  { kind: 'other-church', label: 'NT Churches' },
  { kind: 'excavation', label: 'Excavations' },
  { kind: 'inscription', label: 'Inscriptions' },
  { kind: 'manuscript', label: 'Manuscripts' },
  { kind: 'artifact', label: 'Artifacts' },
  { kind: 'scripture-place', label: 'Scripture Places' },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return `${text.slice(0, maxLen - 1).trimEnd()}…`;
}

function formatVerseList(verses?: number[]): string {
  if (!verses || verses.length === 0) return '';
  const unique = Array.from(new Set(verses)).sort((a, b) => a - b);
  if (unique.length === 1) return `v. ${unique[0]}`;
  if (unique.length <= 4) return `vv. ${unique.join(', ')}`;
  return `vv. ${unique[0]}–${unique[unique.length - 1]}`;
}

function formatRoleLabel(role: ScripturePinRole): string {
  switch (role) {
    case 'verse':
      return 'Selected Verse Location';
    case 'written-from':
      return 'Written From';
    case 'destination':
      return 'Epistle Destination';
    case 'chapter-setting':
    default:
      return 'Chapter Setting';
  }
}

function churchMatchesEra(church: Church, eraFilter: HistoricalEra | 'all'): boolean {
  if (eraFilter === 'all') return true;
  switch (eraFilter) {
    case 'old-testament':
      return false;
    case 'second-temple-gospels':
      return church.group === 'apostolic-judea' || church.foundedYearSort <= 40;
    case 'apostolic-churches':
    case 'early-christian':
      return true;
  }
}

function discoveryMatchesLayer(
  category: DiscoveryCategory,
  layers: MapLayerState,
): boolean {
  switch (category) {
    case 'excavation':
      return layers.showExcavations;
    case 'inscription':
      return layers.showInscriptions;
    case 'manuscript':
      return layers.showManuscripts;
    case 'artifact':
      return layers.showArtifacts;
  }
}

interface DeclutterItem {
  key: string;
  lat: number;
  lng: number;
  priority: number;
}

interface DeclutteredPosition {
  lat: number;
  lng: number;
  anchorLat: number;
  anchorLng: number;
  isOffset: boolean;
}

/**
 * Deterministic zoom-aware radial decluttering for co-located markers
 * (e.g., Jerusalem, Corinth, Ephesus, Caesarea Maritima).
 * Keeps the primary city/church anchor at its exact true coordinate and fans
 * overlapping companion pins cleanly around it so every site is clickable.
 */
function computeDeclutteredPositions(
  items: DeclutterItem[],
  zoom: number,
): Map<string, DeclutteredPosition> {
  const result = new Map<string, DeclutteredPosition>();
  if (items.length === 0) return result;

  const sorted = [...items].sort((a, b) =>
    a.priority !== b.priority ? a.priority - b.priority : a.key.localeCompare(b.key),
  );

  const clampedZoom = Math.max(3, Math.min(18, zoom));
  const degPerPxLng = 360 / (256 * Math.pow(2, clampedZoom));
  const maxGeoClusterDeg = 0.045; // ~5km cap so neighboring towns never merge
  const clusterPxThreshold = 25;

  interface Cluster {
    anchorLat: number;
    anchorLng: number;
    members: DeclutterItem[];
  }

  const clusters: Cluster[] = [];

  for (const item of sorted) {
    let matched: Cluster | null = null;
    for (const cluster of clusters) {
      const dLat = item.lat - cluster.anchorLat;
      const dLng = item.lng - cluster.anchorLng;
      const geoDist = Math.hypot(dLat, dLng);
      if (geoDist > maxGeoClusterDeg) continue;

      const cosLat = Math.max(0.2, Math.cos((cluster.anchorLat * Math.PI) / 180));
      const degPerPxLat = degPerPxLng * cosLat;
      const pxDist = Math.hypot(dLng / degPerPxLng, dLat / degPerPxLat);

      if (pxDist < clusterPxThreshold) {
        matched = cluster;
        break;
      }
    }

    if (matched) {
      matched.members.push(item);
    } else {
      clusters.push({
        anchorLat: item.lat,
        anchorLng: item.lng,
        members: [item],
      });
    }
  }

  const maxGeoRadius =
    clampedZoom <= 5
      ? 0.065
      : clampedZoom === 6
        ? 0.095
        : clampedZoom === 7
          ? 0.125
          : 0.155;

  for (const cluster of clusters) {
    const anchor = cluster.members[0];
    result.set(anchor.key, {
      lat: anchor.lat,
      lng: anchor.lng,
      anchorLat: anchor.lat,
      anchorLng: anchor.lng,
      isOffset: false,
    });

    const satellites = cluster.members.slice(1);
    if (satellites.length === 0) continue;

    const cosLat = Math.max(0.2, Math.cos((cluster.anchorLat * Math.PI) / 180));
    const degPerPxLat = degPerPxLng * cosLat;

    const innerRingCount = Math.min(satellites.length, 6);
    const outerRingCount = Math.max(0, satellites.length - 6);

    satellites.forEach((sat, idx) => {
      const isOuter = idx >= 6;
      const ringIndex = isOuter ? idx - 6 : idx;
      const ringTotal = isOuter ? outerRingCount : innerRingCount;
      const startAngle = isOuter ? -Math.PI / 4 + Math.PI / Math.max(1, ringTotal) : -Math.PI / 4;
      const angle = startAngle + (ringIndex * 2 * Math.PI) / Math.max(1, ringTotal);

      const targetPx = isOuter
        ? 46
        : satellites.length === 1
          ? 24
          : 25 + Math.min(satellites.length, 6) * 1.6;

      let dLng = Math.cos(angle) * targetPx * degPerPxLng;
      let dLat = Math.sin(angle) * targetPx * degPerPxLat;

      const geoLimit = isOuter ? maxGeoRadius * 1.5 : maxGeoRadius;
      const geoOffset = Math.hypot(dLat, dLng);
      if (geoOffset > geoLimit && geoOffset > 0) {
        const scale = geoLimit / geoOffset;
        dLat *= scale;
        dLng *= scale;
      }

      const finalLat = cluster.anchorLat + dLat;
      const finalLng = cluster.anchorLng + dLng;
      const actualPxShift = Math.hypot(
        (finalLng - sat.lng) / degPerPxLng,
        (finalLat - sat.lat) / degPerPxLat,
      );

      result.set(sat.key, {
        lat: finalLat,
        lng: finalLng,
        anchorLat: cluster.anchorLat,
        anchorLng: cluster.anchorLng,
        isOffset: actualPxShift >= 7,
      });
    });
  }

  return result;
}

interface PlacedMarkerRecord {
  key: string;
  marker: L.Marker;
  baseLat: number;
  baseLng: number;
  priority: number;
  legColor: string;
}

function buildChurchTooltipHtml(
  church: Church,
  scripturePin?: ScriptureMapPin,
  isHighlighted?: boolean,
): string {
  const isSeven = church.group === 'seven-churches';
  const dotColor = isSeven
    ? MARKER_PALETTE.sevenChurch.fill
    : MARKER_PALETTE.otherChurch.fill;
  const badgeHtml = isSeven
    ? `<span style="color:#FCD34D;font-size:10px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;margin-left:6px;">✦ Seven Churches</span>`
    : `<span style="color:#D6C7B2;font-size:10px;margin-left:6px;">${escapeHtml(church.province)}</span>`;

  const verseSummary = scripturePin
    ? formatVerseList(scripturePin.verseNumbers)
    : '';
  const activeHtml =
    scripturePin || isHighlighted
      ? `<div style="margin-top:3px;font-size:10.5px;color:#93C5FD;font-weight:600;">● ${
          verseSummary
            ? `Active in Scripture (${escapeHtml(verseSummary)})`
            : scripturePin
              ? escapeHtml(formatRoleLabel(scripturePin.role))
              : 'Referenced in Active Study'
        }</div>`
      : '';

  return `
    <div style="min-width:140px;max-width:250px;white-space:normal;line-height:1.35;">
      <div style="display:flex;align-items:center;flex-wrap:wrap;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:9999px;background:${dotColor};margin-right:6px;flex-shrink:0;"></span>
        <strong style="font-size:12.5px;color:#FFFDF7;">${escapeHtml(church.name)}</strong>
        ${badgeHtml}
      </div>
      <div style="margin-top:2px;font-size:11px;color:#D9CEBE;">
        ${escapeHtml(church.foundedDate)} · ${escapeHtml(church.modernName)}
      </div>
      ${activeHtml}
    </div>
  `;
}

function buildDiscoveryTooltipHtml(
  discovery: ArchaeologicalDiscovery,
  isHighlighted?: boolean,
): string {
  const spec = MARKER_PALETTE.discoveries[discovery.category];
  const activeHtml = isHighlighted
    ? `<div style="margin-top:3px;font-size:10.5px;color:#93C5FD;font-weight:600;">● Linked to Active Passage</div>`
    : '';

  return `
    <div style="min-width:155px;max-width:260px;white-space:normal;line-height:1.35;">
      <div style="display:flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:8px;height:8px;transform:rotate(45deg);border-radius:2px;background:${spec.fill};border:1px solid #FFFDF7;flex-shrink:0;"></span>
        <strong style="font-size:12.5px;color:#FFFDF7;">${escapeHtml(discovery.title)}</strong>
      </div>
      <div style="margin-top:2px;font-size:11px;color:#E5D9C7;">
        ${escapeHtml(spec.label)} · ${escapeHtml(discovery.dateCreated)}
      </div>
      <div style="margin-top:1px;font-size:10.5px;color:#C4B59E;">
        ${escapeHtml(discovery.siteName)}, ${escapeHtml(discovery.country)}
      </div>
      ${activeHtml}
    </div>
  `;
}

function buildScripturePinTooltipHtml(pin: ScriptureMapPin): string {
  const verseSummary = formatVerseList(pin.verseNumbers);
  const roleText = verseSummary
    ? `${formatRoleLabel(pin.role)} · ${verseSummary}`
    : formatRoleLabel(pin.role);

  const modernHtml = pin.modernName
    ? `<span style="color:#CBD5E1;font-weight:400;margin-left:5px;font-size:11px;">(${escapeHtml(pin.modernName)})</span>`
    : '';
  const noteHtml = pin.note
    ? `<div style="margin-top:3px;font-size:10.5px;color:#D6D0C4;">${escapeHtml(truncateText(pin.note, 115))}</div>`
    : '';

  return `
    <div style="min-width:140px;max-width:255px;white-space:normal;line-height:1.35;">
      <div style="display:flex;align-items:center;flex-wrap:wrap;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:9999px;background:#3B82F6;margin-right:6px;flex-shrink:0;"></span>
        <strong style="font-size:12.5px;color:#FFFDF7;">${escapeHtml(pin.name)}</strong>
        ${modernHtml}
      </div>
      <div style="margin-top:2px;font-size:11px;color:#93C5FD;font-weight:600;">
        ${escapeHtml(roleText)}
      </div>
      ${noteHtml}
    </div>
  `;
}

export function AtlasMap({
  churches,
  discoveries,
  routes,
  layers,
  onChangeLayers,
  basemap,
  onChangeBasemap,
  selectedEntity,
  onSelectEntity,
  scripturePins,
  chapterTrail,
  highlightedChurchIds,
  highlightedDiscoveryIds,
  focusTarget,
  compact = false,
  onFitActiveScripture,
}: AtlasMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const routesGroupRef = useRef<L.LayerGroup | null>(null);
  const trailGroupRef = useRef<L.LayerGroup | null>(null);
  const spiderLegsGroupRef = useRef<L.LayerGroup | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const placedMarkersRef = useRef<PlacedMarkerRecord[]>([]);
  const lastFocusNonceRef = useRef<number | null>(null);
  const layersPopoverRef = useRef<HTMLDivElement | null>(null);

  const onSelectEntityRef = useRef(onSelectEntity);
  onSelectEntityRef.current = onSelectEntity;

  const [layersPanelOpen, setLayersPanelOpen] = useState(false);
  const [legendOpen, setLegendOpen] = useState(!compact);
  const [activeRegionId, setActiveRegionId] = useState<string | null>('mediterranean');

  useEffect(() => {
    setLegendOpen(!compact);
  }, [compact]);

  // Close layers popover on outside click or Escape
  useEffect(() => {
    if (!layersPanelOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        layersPopoverRef.current &&
        !layersPopoverRef.current.contains(event.target as Node)
      ) {
        setLayersPanelOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLayersPanelOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [layersPanelOpen]);

  // Refreshes spider-offset coordinates and hairline leader legs when zoom changes
  const updateDeclutterForCurrentZoom = useCallback(() => {
    const map = mapRef.current;
    const spiderLegsGroup = spiderLegsGroupRef.current;
    if (!map || !spiderLegsGroup) return;

    const placed = placedMarkersRef.current;
    spiderLegsGroup.clearLayers();
    if (placed.length === 0) return;

    const positions = computeDeclutteredPositions(
      placed.map((item) => ({
        key: item.key,
        lat: item.baseLat,
        lng: item.baseLng,
        priority: item.priority,
      })),
      map.getZoom(),
    );

    for (const item of placed) {
      const pos = positions.get(item.key);
      if (!pos) continue;
      item.marker.setLatLng([pos.lat, pos.lng]);
      if (pos.isOffset) {
        L.polyline(
          [
            [pos.anchorLat, pos.anchorLng],
            [pos.lat, pos.lng],
          ],
          {
            pane: 'spiderLegsPane',
            color: item.legColor,
            weight: 1.25,
            opacity: 0.55,
            dashArray: '2 3',
            interactive: false,
          },
        ).addTo(spiderLegsGroup);
      }
    }
  }, []);

  // Initialize Leaflet map once + ResizeObserver for split-view responsiveness
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container) return;

    const map = L.map(container, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      minZoom: 3,
      maxZoom: 17,
      zoomControl: false,
      worldCopyJump: true,
      attributionControl: true,
    });

    map.attributionControl.setPrefix(false);

    // Custom panes guarantee crisp museum-grade z-ordering
    const routesPane = map.createPane('routesPane');
    routesPane.style.zIndex = '410';

    const trailPane = map.createPane('trailPane');
    trailPane.style.zIndex = '420';

    const spiderLegsPane = map.createPane('spiderLegsPane');
    spiderLegsPane.style.zIndex = '430';
    spiderLegsPane.style.pointerEvents = 'none';

    const routeStopsPane = map.createPane('routeStopsPane');
    routeStopsPane.style.zIndex = '455';

    const routesGroup = L.layerGroup().addTo(map);
    const trailGroup = L.layerGroup().addTo(map);
    const spiderLegsGroup = L.layerGroup().addTo(map);
    const markersGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    routesGroupRef.current = routesGroup;
    trailGroupRef.current = trailGroup;
    spiderLegsGroupRef.current = spiderLegsGroup;
    markersGroupRef.current = markersGroup;

    const handleZoomEnd = () => {
      updateDeclutterForCurrentZoom();
    };
    const handleDragStart = () => {
      setActiveRegionId(null);
    };

    map.on('zoomend', handleZoomEnd);
    map.on('dragstart', handleDragStart);

    // Smooth resize synchronization for split-screen study layout
    let rafId: number | null = null;
    const scheduleInvalidate = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (mapRef.current) {
          mapRef.current.invalidateSize({ animate: false });
        }
      });
    };

    const resizeObserver = new ResizeObserver(() => {
      scheduleInvalidate();
    });
    resizeObserver.observe(container);
    scheduleInvalidate();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      map.off('zoomend', handleZoomEnd);
      map.off('dragstart', handleDragStart);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      routesGroupRef.current = null;
      trailGroupRef.current = null;
      spiderLegsGroupRef.current = null;
      markersGroupRef.current = null;
      placedMarkersRef.current = [];
    };
  }, [updateDeclutterForCurrentZoom]);

  // Swap basemap tiles cleanly when basemap changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const cfg = BASEMAP_CONFIGS[basemap];
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    const tileOptions: L.TileLayerOptions = {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    };
    if (cfg.maxNativeZoom) {
      tileOptions.maxNativeZoom = cfg.maxNativeZoom;
    }
    if (cfg.subdomains) {
      tileOptions.subdomains = cfg.subdomains;
    }

    const nextTileLayer = L.tileLayer(cfg.url, tileOptions);
    nextTileLayer.addTo(map);
    tileLayerRef.current = nextTileLayer;
  }, [basemap]);

  // Derived active/highlighted IDs & visible entity slices
  const {
    highlightedChurchSet,
    highlightedDiscoverySet,
    scripturePinByChurchId,
    visibleChurches,
    visibleDiscoveries,
    visibleScripturePins,
    counts,
  } = useMemo(() => {
    const hChurches = new Set<string>(highlightedChurchIds ?? []);
    const hDiscoveries = new Set<string>(highlightedDiscoveryIds ?? []);
    const pinByChurch = new Map<string, ScriptureMapPin>();

    for (const pin of scripturePins) {
      if (pin.churchId) {
        hChurches.add(pin.churchId);
        const existing = pinByChurch.get(pin.churchId);
        // Prefer 'verse' pins over chapter-level pins for tooltip metadata
        if (!existing || (pin.role === 'verse' && existing.role !== 'verse')) {
          pinByChurch.set(pin.churchId, pin);
        }
      }
      if (pin.discoveryIds) {
        for (const dId of pin.discoveryIds) {
          hDiscoveries.add(dId);
        }
      }
    }

    const filteredChurches = churches.filter((church) => {
      const isSelected =
        selectedEntity?.type === 'church' && selectedEntity.id === church.id;
      if (isSelected) return true;

      const isSeven = church.group === 'seven-churches';
      if (isSeven && !layers.showSevenChurches) return false;
      if (!isSeven && !layers.showOtherChurches) return false;

      return churchMatchesEra(church, layers.eraFilter);
    });

    const visibleChurchIdSet = new Set(filteredChurches.map((c) => c.id));

    const filteredDiscoveries = discoveries.filter((disc) => {
      const isSelected =
        selectedEntity?.type === 'discovery' && selectedEntity.id === disc.id;
      if (isSelected) return true;

      if (!discoveryMatchesLayer(disc.category, layers)) return false;
      if (layers.eraFilter !== 'all' && disc.era !== layers.eraFilter) return false;
      return true;
    });

    const visibleDiscoveryIdSet = new Set(filteredDiscoveries.map((d) => d.id));

    const filteredScripturePins = scripturePins.filter((pin) => {
      const targetId = pin.placeId ?? pin.id;
      const isSelected =
        selectedEntity?.type === 'place' &&
        (selectedEntity.id === targetId || selectedEntity.id === pin.id);
      if (!layers.showScripturePlaces && !isSelected) return false;

      // Avoid duplicating a church marker that is already visibly rendered on the map
      if (pin.churchId && visibleChurchIdSet.has(pin.churchId)) return false;

      // Avoid duplicating a sole discovery already rendered if there is no distinct placeId
      if (
        !pin.placeId &&
        pin.discoveryIds &&
        pin.discoveryIds.length === 1 &&
        visibleDiscoveryIdSet.has(pin.discoveryIds[0])
      ) {
        return false;
      }

      return true;
    });

    const eraDiscoveries = discoveries.filter(
      (d) => layers.eraFilter === 'all' || d.era === layers.eraFilter,
    );
    const eraChurches = churches.filter((c) => churchMatchesEra(c, layers.eraFilter));

    return {
      highlightedChurchSet: hChurches,
      highlightedDiscoverySet: hDiscoveries,
      scripturePinByChurchId: pinByChurch,
      visibleChurches: filteredChurches,
      visibleDiscoveries: filteredDiscoveries,
      visibleScripturePins: filteredScripturePins,
      counts: {
        sevenChurches: eraChurches.filter((c) => c.group === 'seven-churches').length,
        otherChurches: eraChurches.filter((c) => c.group !== 'seven-churches').length,
        excavation: eraDiscoveries.filter((d) => d.category === 'excavation').length,
        inscription: eraDiscoveries.filter((d) => d.category === 'inscription').length,
        manuscript: eraDiscoveries.filter((d) => d.category === 'manuscript').length,
        artifact: eraDiscoveries.filter((d) => d.category === 'artifact').length,
        scripturePlaces: scripturePins.length,
        chapterTrail: chapterTrail?.length ?? 0,
      },
    };
  }, [
    churches,
    discoveries,
    scripturePins,
    chapterTrail,
    highlightedChurchIds,
    highlightedDiscoveryIds,
    layers,
    selectedEntity,
  ]);

  // Render active Historical Routes
  useEffect(() => {
    const routesGroup = routesGroupRef.current;
    if (!routesGroup) return;

    routesGroup.clearLayers();
    if (layers.activeRouteIds.length === 0) return;

    const activeRouteSet = new Set(layers.activeRouteIds);
    const activeRoutes = routes.filter((route) => activeRouteSet.has(route.id));

    for (const route of activeRoutes) {
      if (route.stops.length < 2) continue;
      const latLngs: [number, number][] = route.stops.map((stop) => [
        stop.lat,
        stop.lng,
      ]);

      // Warm parchment halo under-stroke so route lines pop on every basemap
      L.polyline(latLngs, {
        pane: 'routesPane',
        color: '#FFFDF7',
        weight: 5.5,
        opacity: 0.68,
        lineJoin: 'round',
        lineCap: 'round',
        interactive: false,
      }).addTo(routesGroup);

      const mainLine = L.polyline(latLngs, {
        pane: 'routesPane',
        color: route.color,
        weight: 3,
        opacity: 0.92,
        dashArray: route.dashed ? '7 6' : undefined,
        lineJoin: 'round',
        lineCap: 'round',
      }).addTo(routesGroup);

      mainLine.bindTooltip(
        `<div style="max-width:250px;white-space:normal;line-height:1.35;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="display:inline-block;width:14px;height:3px;border-radius:2px;background:${route.color};flex-shrink:0;"></span>
            <strong style="font-size:12px;color:#FFFDF7;">${escapeHtml(route.name)}</strong>
          </div>
          <div style="margin-top:2px;font-size:11px;color:#D9CEBE;">
            ${escapeHtml(route.era)} · ${escapeHtml(route.scriptureRange)}
          </div>
        </div>`,
        {
          sticky: true,
          direction: 'top',
          offset: [0, -6],
          className: 'ecclesia-tooltip',
        },
      );

      // Waystation dots with stop details
      route.stops.forEach((stop, index) => {
        const stopMarker = L.marker([stop.lat, stop.lng], {
          pane: 'routeStopsPane',
          icon: createRouteStopIcon(route.color),
          zIndexOffset: 20,
        }).addTo(routesGroup);

        const refHtml = stop.scriptureRef
          ? `<span style="color:#FCD34D;font-size:10.5px;font-weight:600;margin-left:6px;">${escapeHtml(stop.scriptureRef.label)}</span>`
          : '';
        const noteHtml = stop.note
          ? `<div style="margin-top:3px;font-size:10.5px;color:#D6D0C4;">${escapeHtml(truncateText(stop.note, 130))}</div>`
          : '';

        stopMarker.bindTooltip(
          `<div style="min-width:150px;max-width:265px;white-space:normal;line-height:1.35;">
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.05em;color:#C9B99F;">
              ${escapeHtml(route.shortName)} · Stop ${index + 1}
            </div>
            <div style="margin-top:1px;">
              <strong style="font-size:12.5px;color:#FFFDF7;">${escapeHtml(stop.label)}</strong>
              ${refHtml}
            </div>
            ${noteHtml}
          </div>`,
          {
            direction: 'top',
            offset: [0, -6],
            className: 'ecclesia-tooltip',
          },
        );

        if (stop.churchId) {
          const churchId = stop.churchId;
          stopMarker.on('click', () => {
            onSelectEntityRef.current({ type: 'church', id: churchId });
          });
        }
      });
    }
  }, [routes, layers.activeRouteIds]);

  // Render Active Chapter Narrative Trail
  useEffect(() => {
    const trailGroup = trailGroupRef.current;
    if (!trailGroup) return;

    trailGroup.clearLayers();
    if (!layers.showChapterTrail || !chapterTrail || chapterTrail.length < 2) {
      return;
    }

    const coords: [number, number][] = chapterTrail.map((pt) => [pt.lat, pt.lng]);

    // Soft glowing sapphire aura
    L.polyline(coords, {
      pane: 'trailPane',
      color: '#3B82F6',
      weight: 8,
      opacity: 0.22,
      lineCap: 'round',
      lineJoin: 'round',
      interactive: false,
    }).addTo(trailGroup);

    // Crisp parchment-contrasted dashed sapphire trail
    L.polyline(coords, {
      pane: 'trailPane',
      color: '#1D4ED8',
      weight: 3,
      opacity: 0.94,
      dashArray: '8 7',
      lineCap: 'round',
      lineJoin: 'round',
    })
      .bindTooltip(
        `<div style="font-size:11.5px;line-height:1.35;">
          <strong style="color:#FFFDF7;">Chapter Narrative Trail</strong>
          <div style="color:#93C5FD;font-size:10.5px;">${chapterTrail.length} sequential stops in passage order</div>
        </div>`,
        {
          sticky: true,
          direction: 'top',
          offset: [0, -6],
          className: 'ecclesia-tooltip',
        },
      )
      .addTo(trailGroup);

    // Sequential numbered badges tucked cleanly next to each trail stop
    chapterTrail.forEach((pt, idx) => {
      // Offset badge subtly SE so it sits like a numbered callout beside the city pin
      const icon = createChapterTrailStopIcon(idx + 1, [-9, -1]);

      const badge = L.marker([pt.lat, pt.lng], {
        pane: 'routeStopsPane',
        icon,
        zIndexOffset: 80 + idx,
      }).addTo(trailGroup);

      const verseText =
        typeof pt.verse === 'number' ? ` · v. ${pt.verse}` : '';
      badge.bindTooltip(
        `<div style="font-size:11.5px;line-height:1.35;">
          <span style="color:#93C5FD;font-weight:700;">Step ${idx + 1}${escapeHtml(verseText)}</span>
          <div style="color:#FFFDF7;font-weight:600;">${escapeHtml(pt.label)}</div>
        </div>`,
        {
          direction: 'top',
          offset: [12, -8],
          className: 'ecclesia-tooltip',
        },
      );
    });
  }, [chapterTrail, layers.showChapterTrail]);

  // Render Churches, Discoveries, and Active Scripture Pins with smart decluttering
  useEffect(() => {
    const map = mapRef.current;
    const markersGroup = markersGroupRef.current;
    const spiderLegsGroup = spiderLegsGroupRef.current;
    if (!map || !markersGroup || !spiderLegsGroup) return;

    markersGroup.clearLayers();
    spiderLegsGroup.clearLayers();

    const declutterInputs: DeclutterItem[] = [];

    for (const church of visibleChurches) {
      declutterInputs.push({
        key: `church:${church.id}`,
        lat: church.lat,
        lng: church.lng,
        priority: church.group === 'seven-churches' ? 0 : 1,
      });
    }

    for (const pin of visibleScripturePins) {
      declutterInputs.push({
        key: `pin:${pin.id}`,
        lat: pin.lat,
        lng: pin.lng,
        priority: 2,
      });
    }

    for (const disc of visibleDiscoveries) {
      declutterInputs.push({
        key: `discovery:${disc.id}`,
        lat: disc.lat,
        lng: disc.lng,
        priority: 3,
      });
    }

    const positions = computeDeclutteredPositions(declutterInputs, map.getZoom());
    const placedRecords: PlacedMarkerRecord[] = [];

    // 1. Churches
    for (const church of visibleChurches) {
      const key = `church:${church.id}`;
      const pos = positions.get(key) ?? {
        lat: church.lat,
        lng: church.lng,
        anchorLat: church.lat,
        anchorLng: church.lng,
        isOffset: false,
      };

      const isSeven = church.group === 'seven-churches';
      const isSelected =
        selectedEntity?.type === 'church' && selectedEntity.id === church.id;
      const linkedPin = scripturePinByChurchId.get(church.id);
      const isHighlighted = highlightedChurchSet.has(church.id);
      const isPulsing = linkedPin?.role === 'verse' || isHighlighted;

      const icon = isSeven
        ? createSevenChurchIcon({
            selected: isSelected,
            highlighted: isHighlighted,
            pulsing: isPulsing,
          })
        : createChurchIcon({
            selected: isSelected,
            highlighted: isHighlighted,
            pulsing: isPulsing,
          });

      const zIndexOffset = isSelected
        ? 1000
        : isPulsing
          ? 650
          : isSeven
            ? 320
            : 220;

      const marker = L.marker([pos.lat, pos.lng], {
        icon,
        zIndexOffset,
      }).addTo(markersGroup);

      marker.bindTooltip(
        buildChurchTooltipHtml(church, linkedPin, isHighlighted),
        {
          direction: 'top',
          offset: [0, -2],
          className: 'ecclesia-tooltip',
        },
      );

      marker.on('click', () => {
        onSelectEntityRef.current({ type: 'church', id: church.id });
      });

      const legColor = isSeven
        ? MARKER_PALETTE.sevenChurch.deep
        : MARKER_PALETTE.otherChurch.fill;

      if (pos.isOffset) {
        L.polyline(
          [
            [pos.anchorLat, pos.anchorLng],
            [pos.lat, pos.lng],
          ],
          {
            pane: 'spiderLegsPane',
            color: legColor,
            weight: 1.25,
            opacity: 0.55,
            dashArray: '2 3',
            interactive: false,
          },
        ).addTo(spiderLegsGroup);
      }

      placedRecords.push({
        key,
        marker,
        baseLat: church.lat,
        baseLng: church.lng,
        priority: isSeven ? 0 : 1,
        legColor,
      });
    }

    // 2. Active Scripture Places (standalone places not already rendered as a visible church)
    for (const pin of visibleScripturePins) {
      const key = `pin:${pin.id}`;
      const pos = positions.get(key) ?? {
        lat: pin.lat,
        lng: pin.lng,
        anchorLat: pin.lat,
        anchorLng: pin.lng,
        isOffset: false,
      };

      const targetPlaceId = pin.placeId ?? pin.id;
      const isSelected =
        selectedEntity?.type === 'place' &&
        (selectedEntity.id === targetPlaceId || selectedEntity.id === pin.id);

      const icon = createScripturePlaceIcon({
        role: pin.role,
        selected: isSelected,
      });

      const zIndexOffset = isSelected
        ? 1020
        : pin.role === 'verse'
          ? 760
          : 600;

      const marker = L.marker([pos.lat, pos.lng], {
        icon,
        zIndexOffset,
      }).addTo(markersGroup);

      marker.bindTooltip(buildScripturePinTooltipHtml(pin), {
        direction: 'top',
        offset: [0, -2],
        className: 'ecclesia-tooltip',
      });

      marker.on('click', () => {
        if (pin.churchId) {
          onSelectEntityRef.current({ type: 'church', id: pin.churchId });
        } else if (pin.placeId) {
          onSelectEntityRef.current({ type: 'place', id: pin.placeId });
        } else if (pin.discoveryIds && pin.discoveryIds.length > 0) {
          onSelectEntityRef.current({
            type: 'discovery',
            id: pin.discoveryIds[0],
          });
        } else {
          onSelectEntityRef.current({ type: 'place', id: pin.id });
        }
      });

      if (pos.isOffset) {
        L.polyline(
          [
            [pos.anchorLat, pos.anchorLng],
            [pos.lat, pos.lng],
          ],
          {
            pane: 'spiderLegsPane',
            color: MARKER_PALETTE.scripturePlace.fill,
            weight: 1.25,
            opacity: 0.55,
            dashArray: '2 3',
            interactive: false,
          },
        ).addTo(spiderLegsGroup);
      }

      placedRecords.push({
        key,
        marker,
        baseLat: pin.lat,
        baseLng: pin.lng,
        priority: 2,
        legColor: MARKER_PALETTE.scripturePlace.fill,
      });
    }

    // 3. Archaeological Discoveries
    for (const disc of visibleDiscoveries) {
      const key = `discovery:${disc.id}`;
      const pos = positions.get(key) ?? {
        lat: disc.lat,
        lng: disc.lng,
        anchorLat: disc.lat,
        anchorLng: disc.lng,
        isOffset: false,
      };

      const isSelected =
        selectedEntity?.type === 'discovery' && selectedEntity.id === disc.id;
      const isHighlighted = highlightedDiscoverySet.has(disc.id);

      const icon = createDiscoveryIcon(disc.category, {
        selected: isSelected,
        highlighted: isHighlighted,
        pulsing: isHighlighted,
      });

      const zIndexOffset = isSelected ? 990 : isHighlighted ? 520 : 120;

      const marker = L.marker([pos.lat, pos.lng], {
        icon,
        zIndexOffset,
      }).addTo(markersGroup);

      marker.bindTooltip(buildDiscoveryTooltipHtml(disc, isHighlighted), {
        direction: 'top',
        offset: [0, -2],
        className: 'ecclesia-tooltip',
      });

      marker.on('click', () => {
        onSelectEntityRef.current({ type: 'discovery', id: disc.id });
      });

      const legColor = MARKER_PALETTE.discoveries[disc.category].fill;
      if (pos.isOffset) {
        L.polyline(
          [
            [pos.anchorLat, pos.anchorLng],
            [pos.lat, pos.lng],
          ],
          {
            pane: 'spiderLegsPane',
            color: legColor,
            weight: 1.25,
            opacity: 0.55,
            dashArray: '2 3',
            interactive: false,
          },
        ).addTo(spiderLegsGroup);
      }

      placedRecords.push({
        key,
        marker,
        baseLat: disc.lat,
        baseLng: disc.lng,
        priority: 3,
        legColor,
      });
    }

    placedMarkersRef.current = placedRecords;
  }, [
    visibleChurches,
    visibleDiscoveries,
    visibleScripturePins,
    selectedEntity,
    highlightedChurchSet,
    highlightedDiscoverySet,
    scripturePinByChurchId,
  ]);

  // Smooth camera transitions triggered by focusTarget
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focusTarget) return;
    if (lastFocusNonceRef.current === focusTarget.nonce) return;

    lastFocusNonceRef.current = focusTarget.nonce;
    setActiveRegionId(null);

    if (focusTarget.bounds && focusTarget.bounds.length >= 2) {
      const bounds = L.latLngBounds(focusTarget.bounds);
      const latSpan = Math.abs(bounds.getNorth() - bounds.getSouth());
      const lngSpan = Math.abs(bounds.getEast() - bounds.getWest());
      if (latSpan < 0.015 && lngSpan < 0.015) {
        const center = bounds.getCenter();
        map.flyTo([center.lat, center.lng], focusTarget.zoom ?? 9, {
          duration: 0.85,
        });
      } else {
        map.flyToBounds(bounds, {
          paddingTopLeft: [44, 68],
          paddingBottomRight: [44, 52],
          maxZoom: focusTarget.zoom ?? 9,
          duration: 0.9,
        });
      }
      return;
    }

    if (focusTarget.bounds && focusTarget.bounds.length === 1) {
      map.flyTo(focusTarget.bounds[0], focusTarget.zoom ?? 8, {
        duration: 0.85,
      });
      return;
    }

    if (
      typeof focusTarget.lat === 'number' &&
      typeof focusTarget.lng === 'number'
    ) {
      map.flyTo([focusTarget.lat, focusTarget.lng], focusTarget.zoom ?? 8, {
        duration: 0.85,
      });
    }
  }, [focusTarget]);

  const handleSelectRegion = (presetId: string) => {
    const preset = REGION_PRESETS.find((r) => r.id === presetId);
    const map = mapRef.current;
    if (!preset || !map) return;
    setActiveRegionId(preset.id);
    map.flyTo(preset.center, preset.zoom, { duration: 0.95 });
  };

  const handleFocusActiveChapter = () => {
    setActiveRegionId(null);
    if (onFitActiveScripture) {
      onFitActiveScripture();
      return;
    }
    const map = mapRef.current;
    if (!map) return;

    const coords: [number, number][] = [
      ...scripturePins.map((p) => [p.lat, p.lng] as [number, number]),
      ...(chapterTrail ?? []).map((pt) => [pt.lat, pt.lng] as [number, number]),
    ];
    if (coords.length === 0) return;
    if (coords.length === 1) {
      map.flyTo(coords[0], 8, { duration: 0.85 });
      return;
    }

    const bounds = L.latLngBounds(coords);
    const latSpan = Math.abs(bounds.getNorth() - bounds.getSouth());
    const lngSpan = Math.abs(bounds.getEast() - bounds.getWest());
    if (latSpan < 0.015 && lngSpan < 0.015) {
      const center = bounds.getCenter();
      map.flyTo([center.lat, center.lng], 9, { duration: 0.85 });
    } else {
      map.flyToBounds(bounds, {
        paddingTopLeft: [44, 68],
        paddingBottomRight: [44, 52],
        maxZoom: 9,
        duration: 0.9,
      });
    }
  };

  const toggleLayerFlag = (
    key: Exclude<keyof MapLayerState, 'activeRouteIds' | 'eraFilter'>,
  ) => {
    onChangeLayers({
      ...layers,
      [key]: !layers[key],
    });
  };

  const toggleRoute = (routeId: string) => {
    const exists = layers.activeRouteIds.includes(routeId);
    const nextRoutes = exists
      ? layers.activeRouteIds.filter((id) => id !== routeId)
      : [...layers.activeRouteIds, routeId];
    onChangeLayers({
      ...layers,
      activeRouteIds: nextRoutes,
    });
  };

  const handleResetFilters = () => {
    onChangeLayers({
      showSevenChurches: true,
      showOtherChurches: true,
      showExcavations: true,
      showInscriptions: true,
      showManuscripts: true,
      showArtifacts: true,
      showScripturePlaces: true,
      showChapterTrail: true,
      activeRouteIds: [],
      eraFilter: 'all',
    });
  };

  const activeLayerToggleCount = [
    layers.showSevenChurches,
    layers.showOtherChurches,
    layers.showExcavations,
    layers.showInscriptions,
    layers.showManuscripts,
    layers.showArtifacts,
    layers.showScripturePlaces,
    layers.showChapterTrail,
  ].filter(Boolean).length;

  const activeRoutes = useMemo(() => {
    if (layers.activeRouteIds.length === 0) return [];
    const set = new Set(layers.activeRouteIds);
    return routes.filter((r) => set.has(r.id));
  }, [routes, layers.activeRouteIds]);

  const basemapConfig = BASEMAP_CONFIGS[basemap];
  const hasActiveScripture =
    scripturePins.length > 0 || (chapterTrail !== undefined && chapterTrail.length > 0);
  const hasCustomFilters =
    activeLayerToggleCount < 8 ||
    layers.activeRouteIds.length > 0 ||
    layers.eraFilter !== 'all';

  return (
    <div
      className={`relative h-full w-full overflow-hidden select-none ${
        basemapConfig.warmParchment ? 'atlas-map-parchment' : ''
      }`}
      style={{ backgroundColor: basemapConfig.canvasBg }}
    >
      {/* Leaflet Mount Surface */}
      <div
        ref={mapContainerRef}
        className="h-full w-full"
        aria-label="Interactive Historical Biblical Atlas Map"
      />

      {/* Subtle Museum Cartographic Inset Frame */}
      <div className="pointer-events-none absolute inset-0 z-[500] ring-1 ring-inset ring-[#8C7756]/25" />

      {/* TOP FLOATING CONTROLS ROW */}
      <div className="pointer-events-none absolute top-3 right-3 left-3 z-[1000] flex flex-col gap-1.5">
        {/* Primary Row: Focus Chapter (left) + Basemap & Layers (right) */}
        <div className="flex items-start justify-between gap-2">
          <div className="pointer-events-auto flex min-w-0 items-center gap-1.5">
            {hasActiveScripture && (
              <button
                type="button"
                onClick={handleFocusActiveChapter}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#1E40AF] bg-[#1D4ED8] font-semibold text-white shadow-md transition hover:bg-[#1E40AF] ${
                  compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-1.5 text-xs'
                }`}
                title="Zoom map to active Bible chapter locations"
              >
                <Crosshair className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
                <span>Focus Chapter</span>
                {scripturePins.length > 0 && (
                  <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] leading-none font-bold">
                    {scripturePins.length}
                  </span>
                )}
              </button>
            )}
          </div>

          {/* Top-Right: Basemap Switcher + Layers & Routes Popover */}
          <div
            ref={layersPopoverRef}
            className="pointer-events-auto relative flex shrink-0 items-center gap-1.5"
          >
            {/* Basemap Segmented Switcher */}
            <div
              role="group"
              aria-label="Basemap style"
              className="flex items-center rounded-xl border border-[#DFD5C3] bg-[#FCF9F2]/95 p-0.5 shadow-md backdrop-blur-md"
            >
              {BASEMAP_ORDER.map((id) => {
                const cfg = BASEMAP_CONFIGS[id];
                const isSelected = basemap === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeBasemap(id)}
                    title={`${cfg.label} — ${cfg.description}`}
                    className={`cursor-pointer rounded-lg font-medium transition ${
                      compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1 text-xs'
                    } ${
                      isSelected
                        ? 'bg-[#2C241B] text-[#FAF6ED] shadow-xs'
                        : 'text-[#5A4D3E] hover:bg-[#EFE7D8]/70 hover:text-[#1F1C18]'
                    }`}
                  >
                    {cfg.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Layers & Routes Trigger Button */}
            <button
              type="button"
              onClick={() => setLayersPanelOpen((prev) => !prev)}
              aria-expanded={layersPanelOpen}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border font-semibold shadow-md backdrop-blur-md transition ${
                compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-1.5 text-xs'
              } ${
                layersPanelOpen
                  ? 'border-[#2C241B] bg-[#2C241B] text-[#FAF6ED]'
                  : 'border-[#DFD5C3] bg-[#FCF9F2]/95 text-[#2C241B] hover:border-[#B8860B]/70 hover:bg-[#FFFDF8]'
              }`}
            >
            <Layers className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
            <span>{compact ? 'Layers' : 'Layers & Routes'}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                layersPanelOpen
                  ? 'bg-[#D4A017]/25 text-[#FDE68A]'
                  : layers.activeRouteIds.length > 0 || layers.eraFilter !== 'all'
                    ? 'bg-[#D4A017]/20 text-[#8A5A00]'
                    : 'bg-[#E9E0CF] text-[#4F4336]'
              }`}
            >
              {activeLayerToggleCount + layers.activeRouteIds.length}
            </span>
          </button>

          {/* Collapsible Layers & Routes Popover */}
          {layersPanelOpen && (
            <div className="absolute top-full right-0 mt-2 max-h-[min(72vh,560px)] w-[300px] overflow-y-auto rounded-2xl border border-[#DFD5C3] bg-[#FCF9F2]/97 p-3.5 text-[#1F1C18] shadow-2xl backdrop-blur-md sm:w-[328px]">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#E7DEC9] pb-2.5">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#B8860B]" />
                  <h3 className="font-serif text-sm font-semibold tracking-tight text-[#1F1C18]">
                    Map Layers &amp; Routes
                  </h3>
                </div>
                <div className="flex items-center gap-1">
                  {hasCustomFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-[#8A5A00] transition hover:bg-[#F3E9D4]"
                      title="Reset all layers, routes, and era filter"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setLayersPanelOpen(false)}
                    className="cursor-pointer rounded-md p-1 text-[#6B5D4D] transition hover:bg-[#EFE7D8] hover:text-[#1F1C18]"
                    aria-label="Close layers panel"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Historical Era Filter */}
              <div className="mt-3">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-[10.5px] font-semibold tracking-wider text-[#6F604F] uppercase">
                    Historical Era
                  </span>
                  {layers.eraFilter !== 'all' && (
                    <span className="text-[10.5px] font-medium text-[#9A6700]">
                      Filtered
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1">
                  {ERA_OPTIONS.map((era) => {
                    const active = layers.eraFilter === era.id;
                    return (
                      <button
                        key={era.id}
                        type="button"
                        onClick={() =>
                          onChangeLayers({ ...layers, eraFilter: era.id })
                        }
                        className={`cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                          active
                            ? 'border-[#2C241B] bg-[#2C241B] text-[#FAF6ED]'
                            : 'border-[#E2D8C5] bg-white/75 text-[#4B3F32] hover:border-[#B8860B]/60 hover:bg-white'
                        }`}
                      >
                        {era.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Site & Scripture Layer Toggles */}
              <div className="mt-3.5 border-t border-[#E7DEC9] pt-3">
                <div className="mb-2 text-[10.5px] font-semibold tracking-wider text-[#6F604F] uppercase">
                  Cartographic Layers
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <LayerToggleTile
                    label="Seven Churches"
                    count={counts.sevenChurches}
                    color={MARKER_PALETTE.sevenChurch.fill}
                    checked={layers.showSevenChurches}
                    onClick={() => toggleLayerFlag('showSevenChurches')}
                  />
                  <LayerToggleTile
                    label="NT Churches"
                    count={counts.otherChurches}
                    color={MARKER_PALETTE.otherChurch.fill}
                    checked={layers.showOtherChurches}
                    onClick={() => toggleLayerFlag('showOtherChurches')}
                  />
                  <LayerToggleTile
                    label="Excavations"
                    count={counts.excavation}
                    color={MARKER_PALETTE.discoveries.excavation.fill}
                    shape="diamond"
                    checked={layers.showExcavations}
                    onClick={() => toggleLayerFlag('showExcavations')}
                  />
                  <LayerToggleTile
                    label="Inscriptions"
                    count={counts.inscription}
                    color={MARKER_PALETTE.discoveries.inscription.fill}
                    shape="diamond"
                    checked={layers.showInscriptions}
                    onClick={() => toggleLayerFlag('showInscriptions')}
                  />
                  <LayerToggleTile
                    label="Manuscripts"
                    count={counts.manuscript}
                    color={MARKER_PALETTE.discoveries.manuscript.fill}
                    shape="diamond"
                    checked={layers.showManuscripts}
                    onClick={() => toggleLayerFlag('showManuscripts')}
                  />
                  <LayerToggleTile
                    label="Artifacts"
                    count={counts.artifact}
                    color={MARKER_PALETTE.discoveries.artifact.fill}
                    shape="diamond"
                    checked={layers.showArtifacts}
                    onClick={() => toggleLayerFlag('showArtifacts')}
                  />
                  <LayerToggleTile
                    label="Scripture Pins"
                    count={counts.scripturePlaces}
                    color={MARKER_PALETTE.scripturePlace.fill}
                    checked={layers.showScripturePlaces}
                    onClick={() => toggleLayerFlag('showScripturePlaces')}
                  />
                  <LayerToggleTile
                    label="Chapter Trail"
                    count={counts.chapterTrail}
                    color="#1D4ED8"
                    shape="line"
                    checked={layers.showChapterTrail}
                    onClick={() => toggleLayerFlag('showChapterTrail')}
                  />
                </div>
              </div>

              {/* Historical Routes & Missionary Journeys */}
              <div className="mt-3.5 border-t border-[#E7DEC9] pt-3">
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <RouteIcon className="h-3.5 w-3.5 text-[#8C6D46]" />
                    <span className="text-[10.5px] font-semibold tracking-wider text-[#6F604F] uppercase">
                      Historical Routes
                    </span>
                  </div>
                  {layers.activeRouteIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        onChangeLayers({ ...layers, activeRouteIds: [] })
                      }
                      className="cursor-pointer text-[11px] font-medium text-[#8A5A00] hover:underline"
                    >
                      Clear ({layers.activeRouteIds.length})
                    </button>
                  )}
                </div>

                <div className="space-y-1">
                  {routes.map((route) => {
                    const isActive = layers.activeRouteIds.includes(route.id);
                    return (
                      <button
                        key={route.id}
                        type="button"
                        onClick={() => toggleRoute(route.id)}
                        className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border px-2.5 py-2 text-left transition ${
                          isActive
                            ? 'border-[#C9A66B] bg-[#F6EFE0]'
                            : 'border-transparent bg-white/60 hover:border-[#E4DAC7] hover:bg-white'
                        }`}
                      >
                        <span className="mt-1.5 flex shrink-0 items-center">
                          <svg width="20" height="6" viewBox="0 0 20 6" aria-hidden="true">
                            <line
                              x1="1"
                              y1="3"
                              x2="19"
                              y2="3"
                              stroke={route.color}
                              strokeWidth="2.8"
                              strokeLinecap="round"
                              strokeDasharray={route.dashed ? '4 3' : undefined}
                            />
                          </svg>
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-semibold text-[#1F1C18]">
                            {route.shortName}
                          </div>
                          <div className="truncate text-[10.5px] text-[#6D5F4E]">
                            {route.era} · {route.scriptureRange}
                          </div>
                        </div>
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-md border transition ${
                            isActive
                              ? 'border-[#2C241B] bg-[#2C241B] text-[#FAF6ED]'
                              : 'border-[#D4C7B0] bg-white'
                          }`}
                        >
                          {isActive && <Check className="h-3 w-3 stroke-[2.6]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
          </div>
        </div>

        {/* Secondary Row: Region Quick-Jump Pills (cleanly below controls, never overlaps) */}
        <div className="pointer-events-auto flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {REGION_PRESETS.map((preset) => {
            const isActive = activeRegionId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectRegion(preset.id)}
                title={preset.label}
                className={`shrink-0 cursor-pointer rounded-full border font-medium shadow-sm backdrop-blur-md transition ${
                  compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1 text-xs'
                } ${
                  isActive
                    ? 'border-[#231D16] bg-[#231D16]/95 text-[#FAF6ED]'
                    : 'border-[#DFD5C3] bg-[#FCF9F2]/93 text-[#3E3429] hover:border-[#B8860B]/60 hover:bg-[#FFFDF8]'
                }`}
              >
                {preset.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM-LEFT: COMPACT TOGGLEABLE ATLAS LEGEND */}
      <div className="pointer-events-auto absolute bottom-3 left-3 z-[1000]">
        {!legendOpen ? (
          <button
            type="button"
            onClick={() => setLegendOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#DFD5C3] bg-[#FCF9F2]/95 px-3 py-1.5 text-xs font-semibold text-[#2C241B] shadow-md backdrop-blur-md transition hover:border-[#B8860B]/70 hover:bg-[#FFFDF8]"
          >
            <span className="flex items-center -space-x-1">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full border border-white"
                style={{ backgroundColor: MARKER_PALETTE.sevenChurch.fill }}
              />
              <span
                className="inline-block h-2.5 w-2.5 rounded-full border border-white"
                style={{ backgroundColor: MARKER_PALETTE.otherChurch.fill }}
              />
              <span
                className="inline-block h-2.5 w-2.5 rotate-45 rounded-[2px] border border-white"
                style={{ backgroundColor: MARKER_PALETTE.discoveries.excavation.fill }}
              />
              <span
                className="inline-block h-2.5 w-2.5 rounded-full border border-white"
                style={{ backgroundColor: MARKER_PALETTE.scripturePlace.fill }}
              />
            </span>
            <span>Legend</span>
            <ChevronUp className="h-3.5 w-3.5 text-[#6D5F4E]" />
          </button>
        ) : (
          <div className="w-[244px] rounded-2xl border border-[#DFD5C3] bg-[#FCF9F2]/95 px-3 py-2.5 shadow-lg backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-[#EAE1CE] pb-1.5">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#B8860B]" />
                <span className="font-serif text-xs font-semibold tracking-wide text-[#2C241B]">
                  Atlas Legend
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLegendOpen(false)}
                className="cursor-pointer rounded-md p-0.5 text-[#6D5F4E] transition hover:bg-[#EFE7D8] hover:text-[#1F1C18]"
                aria-label="Collapse map legend"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1.5">
              {LEGEND_ITEMS.map((item) => (
                <div
                  key={item.kind}
                  className="flex items-center gap-1.5 text-[11px] font-medium text-[#3A3127]"
                >
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center"
                    dangerouslySetInnerHTML={{
                      __html: getLegendSwatchSvg(item.kind, 18),
                    }}
                  />
                  <span className="truncate">{item.label}</span>
                </div>
              ))}
            </div>

            {(activeRoutes.length > 0 ||
              (layers.showChapterTrail &&
                chapterTrail &&
                chapterTrail.length >= 2)) && (
              <div className="mt-2 space-y-1 border-t border-[#EAE1CE] pt-2">
                {layers.showChapterTrail &&
                  chapterTrail &&
                  chapterTrail.length >= 2 && (
                    <div className="flex items-center gap-2 text-[10.5px] font-medium text-[#1E40AF]">
                      <svg width="20" height="6" viewBox="0 0 20 6" aria-hidden="true">
                        <line
                          x1="1"
                          y1="3"
                          x2="19"
                          y2="3"
                          stroke="#1D4ED8"
                          strokeWidth="2.5"
                          strokeDasharray="4 3"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="truncate">Active Chapter Trail</span>
                    </div>
                  )}

                {activeRoutes.slice(0, 3).map((route) => (
                  <div
                    key={route.id}
                    className="flex items-center gap-2 text-[10.5px] font-medium text-[#4B3F32]"
                  >
                    <svg width="20" height="6" viewBox="0 0 20 6" aria-hidden="true">
                      <line
                        x1="1"
                        y1="3"
                        x2="19"
                        y2="3"
                        stroke={route.color}
                        strokeWidth="2.5"
                        strokeDasharray={route.dashed ? '4 3' : undefined}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="truncate">{route.shortName}</span>
                  </div>
                ))}

                {activeRoutes.length > 3 && (
                  <div className="text-[10px] text-[#7A6B58]">
                    +{activeRoutes.length - 3} more active route
                    {activeRoutes.length - 3 > 1 ? 's' : ''}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* BOTTOM-RIGHT: SLEEK CARTOGRAPHIC ZOOM & RESET STACK */}
      <div className="pointer-events-auto absolute right-3 bottom-7 z-[1000] flex flex-col overflow-hidden rounded-xl border border-[#DFD5C3] bg-[#FCF9F2]/95 shadow-md backdrop-blur-md">
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn()}
          className="flex h-8 w-8 cursor-pointer items-center justify-center border-b border-[#EAE1CE] text-[#3A3127] transition hover:bg-[#EFE7D8] hover:text-[#1F1C18]"
          aria-label="Zoom in"
          title="Zoom in"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut()}
          className="flex h-8 w-8 cursor-pointer items-center justify-center border-b border-[#EAE1CE] text-[#3A3127] transition hover:bg-[#EFE7D8] hover:text-[#1F1C18]"
          aria-label="Zoom out"
          title="Zoom out"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => handleSelectRegion('mediterranean')}
          className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#3A3127] transition hover:bg-[#EFE7D8] hover:text-[#1F1C18]"
          aria-label="Reset map view to Eastern Mediterranean"
          title="Eastern Mediterranean Overview"
        >
          <Compass className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

interface LayerToggleTileProps {
  label: string;
  count: number;
  color: string;
  shape?: 'circle' | 'diamond' | 'line';
  checked: boolean;
  onClick: () => void;
}

function LayerToggleTile({
  label,
  count,
  color,
  shape = 'circle',
  checked,
  onClick,
}: LayerToggleTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex cursor-pointer items-center justify-between gap-1.5 rounded-xl border px-2.5 py-1.5 text-left transition ${
        checked
          ? 'border-[#D5C7AE] bg-white text-[#1F1C18] shadow-2xs'
          : 'border-transparent bg-[#F2ECE0]/70 text-[#867765] hover:bg-[#EFE7D8]'
      }`}
    >
      <span className="flex min-w-0 items-center gap-1.5">
        {shape === 'diamond' ? (
          <span
            className="h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2px] transition-opacity"
            style={{ backgroundColor: color, opacity: checked ? 1 : 0.35 }}
          />
        ) : shape === 'line' ? (
          <span
            className="h-0.5 w-3 shrink-0 rounded-full border-t-2 border-dashed transition-opacity"
            style={{ borderColor: color, opacity: checked ? 1 : 0.35 }}
          />
        ) : (
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full transition-opacity"
            style={{ backgroundColor: color, opacity: checked ? 1 : 0.35 }}
          />
        )}
        <span className="truncate text-[11px] font-medium">{label}</span>
      </span>
      <span
        className={`shrink-0 text-[10px] font-semibold tabular-nums ${
          checked ? 'text-[#736452]' : 'text-[#A09280]'
        }`}
      >
        {count}
      </span>
    </button>
  );
}

export default AtlasMap;
