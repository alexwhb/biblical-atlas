import L from 'leaflet';
import type { DiscoveryCategory, MapBasemap } from '../types/atlas';

export interface RegionPreset {
  id: string;
  label: string;
  shortLabel: string;
  center: [number, number];
  zoom: number;
}

export const REGION_PRESETS: RegionPreset[] = [
  {
    id: 'mediterranean',
    label: 'Eastern Mediterranean Overview',
    shortLabel: 'Mediterranean',
    center: [36.2, 27.5],
    zoom: 5,
  },
  {
    id: 'seven-churches',
    label: 'Seven Churches / Asia Minor',
    shortLabel: 'Seven Churches',
    center: [38.55, 28.0],
    zoom: 7,
  },
  {
    id: 'holy-land',
    label: 'Holy Land & Jerusalem',
    shortLabel: 'Holy Land',
    center: [32.15, 35.25],
    zoom: 8,
  },
  {
    id: 'greece',
    label: 'Greece & Macedonia',
    shortLabel: 'Greece',
    center: [39.4, 23.2],
    zoom: 7,
  },
  {
    id: 'syria-cyprus',
    label: 'Syria, Cyprus & Galatia',
    shortLabel: 'Syria & Cyprus',
    center: [36.5, 34.0],
    zoom: 6,
  },
  {
    id: 'italy-rome',
    label: 'Italy & Rome',
    shortLabel: 'Italy & Rome',
    center: [40.9, 14.3],
    zoom: 6,
  },
  {
    id: 'mesopotamia-egypt',
    label: 'Mesopotamia & Egypt',
    shortLabel: 'Mesopotamia & Egypt',
    center: [32.5, 39.0],
    zoom: 5,
  },
];

export interface BasemapConfig {
  id: MapBasemap;
  label: string;
  shortLabel: string;
  description: string;
  url: string;
  attribution: string;
  subdomains?: string;
  maxZoom: number;
  maxNativeZoom?: number;
  warmParchment: boolean;
  canvasBg: string;
}

export const BASEMAP_CONFIGS: Record<MapBasemap, BasemapConfig> = {
  atlas: {
    id: 'atlas',
    label: 'Historical Atlas',
    shortLabel: 'Atlas',
    description: 'National Geographic style relief & warm archival atlas tones',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}',
    attribution:
      'Tiles &copy; Esri &mdash; National Geographic, Esri, DeLorme, NAVTEQ, UNEP-WCMC',
    maxZoom: 16,
    maxNativeZoom: 12,
    warmParchment: true,
    canvasBg: '#E6DEC8',
  },
  terrain: {
    id: 'terrain',
    label: 'Physical Topo',
    shortLabel: 'Topo',
    description: 'Relief shading, rivers, and topographic contours',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution:
      'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, USGS, FAO, NPS, NRCAN',
    maxZoom: 18,
    maxNativeZoom: 17,
    warmParchment: false,
    canvasBg: '#DCE5EC',
  },
  satellite: {
    id: 'satellite',
    label: 'Satellite Imagery',
    shortLabel: 'Satellite',
    description: 'High-resolution aerial and satellite photography',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution:
      'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics, GIS User Community',
    maxZoom: 18,
    maxNativeZoom: 17,
    warmParchment: false,
    canvasBg: '#19222C',
  },
  clean: {
    id: 'clean',
    label: 'Ancient Relief',
    shortLabel: 'Relief',
    description: 'Label-free physical terrain highlighting biblical sites & routes',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Physical_Map/MapServer/tile/{z}/{y}/{x}',
    attribution:
      'Tiles &copy; Esri &mdash; Source: US National Park Service',
    maxZoom: 15,
    maxNativeZoom: 8,
    warmParchment: true,
    canvasBg: '#E8DFC8',
  },
};

export interface DiscoveryColorSpec {
  fill: string;
  border: string;
  softBg: string;
  label: string;
  pluralLabel: string;
}

export const MARKER_PALETTE = {
  sevenChurch: {
    fill: '#D4A017',
    deep: '#B8860B',
    border: '#8A6206',
    innerRing: '#FBE7A1',
    pulse: '#D4A017',
    halo: '#FDE68A',
  },
  otherChurch: {
    fill: '#8C2F39',
    deep: '#6F222B',
    border: '#571820',
    pulse: '#B45309',
    halo: '#F5D08A',
  },
  scripturePlace: {
    fill: '#1D4ED8',
    deep: '#1E40AF',
    border: '#1E3A8A',
    softFill: '#2563EB',
    pulse: '#2563EB',
    halo: '#93C5FD',
  },
  discoveries: {
    excavation: {
      fill: '#0F766E',
      border: '#0B524C',
      softBg: 'rgba(15, 118, 110, 0.18)',
      label: 'Excavation',
      pluralLabel: 'Excavations',
    },
    inscription: {
      fill: '#4338CA',
      border: '#312E81',
      softBg: 'rgba(67, 56, 202, 0.18)',
      label: 'Inscription',
      pluralLabel: 'Inscriptions',
    },
    manuscript: {
      fill: '#92400E',
      border: '#6B2F0A',
      softBg: 'rgba(146, 64, 14, 0.18)',
      label: 'Manuscript',
      pluralLabel: 'Manuscripts',
    },
    artifact: {
      fill: '#3F6212',
      border: '#2B440C',
      softBg: 'rgba(63, 98, 18, 0.18)',
      label: 'Artifact',
      pluralLabel: 'Artifacts',
    },
  } satisfies Record<DiscoveryCategory, DiscoveryColorSpec>,
} as const;

export interface MarkerVisualOptions {
  selected?: boolean;
  highlighted?: boolean;
  pulsing?: boolean;
}

export type ScripturePinRole =
  | 'verse'
  | 'chapter-setting'
  | 'destination'
  | 'written-from';

export interface ScriptureMarkerVisualOptions {
  role?: ScripturePinRole;
  selected?: boolean;
}

/**
 * Seven-branched golden lampstand emblem (Rev 1:20) centered on a 24x24 viewBox.
 */
function lampstandGlyphPaths(): string {
  return [
    '<path d="M12 5.4v12.8" stroke="#FFFDF7" stroke-width="1.45" stroke-linecap="round"/>',
    '<path d="M8.5 18.4h7" stroke="#FFFDF7" stroke-width="1.5" stroke-linecap="round"/>',
    '<path d="M10.1 17h3.8" stroke="#FFFDF7" stroke-width="1.25" stroke-linecap="round"/>',
    '<path d="M9.6 7.4v2.7a2.4 2.4 0 0 0 4.8 0V7.4" fill="none" stroke="#FFFDF7" stroke-width="1.25" stroke-linecap="round"/>',
    '<path d="M7.3 7.2v3.3a4.7 4.7 0 0 0 9.4 0V7.2" fill="none" stroke="#FFFDF7" stroke-width="1.25" stroke-linecap="round"/>',
    '<path d="M5.1 7v3.8a6.9 6.9 0 0 0 13.8 0V7" fill="none" stroke="#FFFDF7" stroke-width="1.25" stroke-linecap="round"/>',
  ].join('');
}

/**
 * Basilica arch & subtle cross apex glyph centered on a 24x24 viewBox.
 */
function basilicaGlyphPaths(): string {
  return [
    '<path d="M12 4.3v3.3M10.4 5.9h3.2" stroke="#FFFDF7" stroke-width="1.45" stroke-linecap="round"/>',
    '<path d="M6.8 18.2v-5.7a5.2 5.2 0 0 1 10.4 0v5.7" fill="none" stroke="#FFFDF7" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>',
    '<path d="M9.7 18.2v-3.1a2.3 2.3 0 0 1 4.6 0v3.1" fill="none" stroke="#FFFDF7" stroke-width="1.35" stroke-linecap="round"/>',
    '<path d="M5.4 18.2h13.2" stroke="#FFFDF7" stroke-width="1.6" stroke-linecap="round"/>',
  ].join('');
}

/**
 * Category-specific archaeological glyph centered on a 24x24 viewBox.
 */
function discoveryGlyphPaths(category: DiscoveryCategory): string {
  switch (category) {
    case 'excavation':
      // Classical fluted column / ruin architrave
      return [
        '<path d="M6.4 7.5h11.2M7.5 9.2h9M7.2 17.6h9.6" stroke="#FFFDF7" stroke-width="1.5" stroke-linecap="round"/>',
        '<path d="M9.3 9.4v8M12 9.4v8M14.7 9.4v8" stroke="#FFFDF7" stroke-width="1.45" stroke-linecap="round"/>',
      ].join('');
    case 'inscription':
      // Arched stone stele / carved tablet with epigraphic lines
      return [
        '<path d="M7.6 17.8V9.4a4.4 4.4 0 0 1 8.8 0v8.4z" fill="none" stroke="#FFFDF7" stroke-width="1.5" stroke-linejoin="round"/>',
        '<path d="M9.7 10.4h4.6M9.7 12.8h4.6M9.7 15.2h3.2" stroke="#FFFDF7" stroke-width="1.3" stroke-linecap="round"/>',
      ].join('');
    case 'manuscript':
      // Ancient rolled papyrus scroll
      return [
        '<path d="M8.5 7.4h7.3a1.7 1.7 0 0 1 1.7 1.7v1.1H9.8v6.2a1.7 1.7 0 0 1-3.4 0V9.1a1.7 1.7 0 0 1 1.7-1.7z" fill="none" stroke="#FFFDF7" stroke-width="1.45" stroke-linejoin="round"/>',
        '<path d="M9.8 10.2h6.4v6.1a1.7 1.7 0 0 1-1.7 1.7H8.1" fill="none" stroke="#FFFDF7" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>',
        '<path d="M11.6 12.7h2.9M11.6 15h2.2" stroke="#FFFDF7" stroke-width="1.25" stroke-linecap="round"/>',
      ].join('');
    case 'artifact':
      // Classical two-handled amphora vessel
      return [
        '<path d="M10.1 6.3h3.8M10.8 6.3v2.3c0 0.7-2.6 1.8-2.6 4.4 0 2.1 1.3 3.7 2.5 4.4v1h2.6v-1c1.2-0.7 2.5-2.3 2.5-4.4 0-2.6-2.6-3.7-2.6-4.4V6.3" fill="none" stroke="#FFFDF7" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>',
        '<path d="M10.3 8.1c-1.8 0-2.4 1.3-2 2.9M13.7 8.1c1.8 0 2.4 1.3 2 2.9" fill="none" stroke="#FFFDF7" stroke-width="1.25" stroke-linecap="round"/>',
      ].join('');
  }
}

function scripturePinGlyphPaths(role: ScripturePinRole): string {
  switch (role) {
    case 'verse':
      // Four-point radiant compass star
      return '<path d="M12 6.8l1.25 3.15L16.4 11.2l-3.15 1.25L12 15.6l-1.25-3.15L7.6 11.2l3.15-1.25z" fill="#FFFDF7"/>';
    case 'written-from':
      // Stylized nib / origin dot
      return '<circle cx="12" cy="11.2" r="2.7" fill="none" stroke="#FFFDF7" stroke-width="1.6"/><circle cx="12" cy="11.2" r="1.05" fill="#FFFDF7"/>';
    case 'destination':
      // Concentric destination target
      return '<circle cx="12" cy="11.2" r="3.6" fill="none" stroke="#FFFDF7" stroke-width="1.35"/><circle cx="12" cy="11.2" r="1.45" fill="#FFFDF7"/>';
    case 'chapter-setting':
    default:
      // Crisp glowing center beacon
      return '<circle cx="12" cy="11.2" r="3.1" fill="#FFFDF7"/>';
  }
}

export function createSevenChurchIcon(
  options: MarkerVisualOptions = {},
): L.DivIcon {
  const { selected = false, highlighted = false, pulsing = false } = options;
  const size = selected ? 40 : highlighted ? 35 : 31;
  const p = MARKER_PALETTE.sevenChurch;
  const showPulse = pulsing || highlighted;

  const haloSvg = selected
    ? `<circle cx="18" cy="18" r="16.8" fill="none" stroke="${p.halo}" stroke-width="2.4" opacity="0.96"/>`
    : highlighted
      ? `<circle cx="18" cy="18" r="16.4" fill="none" stroke="${p.fill}" stroke-width="1.7" opacity="0.72"/>`
      : '';

  const pulseHtml = showPulse
    ? `<span class="marker-pulse-ring" style="position:absolute;inset:-4px;border-radius:9999px;border:2px solid ${p.pulse};background:rgba(212,160,23,0.22);pointer-events:none;"></span>`
    : '';

  const shadow = selected
    ? 'drop-shadow(0 4px 10px rgba(80, 52, 6, 0.48))'
    : 'drop-shadow(0 2px 5px rgba(34, 24, 10, 0.36))';

  const html = `
    <div style="position:relative;width:${size}px;height:${size}px;overflow:visible;cursor:pointer;">
      ${pulseHtml}
      <svg width="${size}" height="${size}" viewBox="0 0 36 36" style="position:relative;z-index:2;display:block;filter:${shadow};">
        ${haloSvg}
        <circle cx="18" cy="18" r="14.2" fill="${p.deep}" stroke="#FFFDF7" stroke-width="2"/>
        <circle cx="18" cy="17.5" r="11.8" fill="${p.fill}" stroke="${p.innerRing}" stroke-width="0.9"/>
        <g transform="translate(6, 6)">
          ${lampstandGlyphPaths()}
        </g>
      </svg>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'ecclesia-marker-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    tooltipAnchor: [0, -size / 2 - 2],
  });
}

export function createChurchIcon(
  options: MarkerVisualOptions = {},
): L.DivIcon {
  const { selected = false, highlighted = false, pulsing = false } = options;
  const size = selected ? 34 : highlighted ? 30 : 25;
  const p = MARKER_PALETTE.otherChurch;
  const showPulse = pulsing || highlighted;

  const haloSvg = selected
    ? `<circle cx="18" cy="18" r="16.6" fill="none" stroke="${p.halo}" stroke-width="2.4" opacity="0.96"/>`
    : highlighted
      ? `<circle cx="18" cy="18" r="16.2" fill="none" stroke="${p.pulse}" stroke-width="1.6" opacity="0.72"/>`
      : '';

  const pulseHtml = showPulse
    ? `<span class="marker-pulse-ring" style="position:absolute;inset:-4px;border-radius:9999px;border:2px solid ${p.pulse};background:rgba(140,47,57,0.2);pointer-events:none;"></span>`
    : '';

  const rimColor = highlighted || selected ? '#FFF8E7' : '#FFFDF7';
  const shadow = selected
    ? 'drop-shadow(0 4px 10px rgba(72, 20, 26, 0.45))'
    : 'drop-shadow(0 2px 4px rgba(28, 18, 14, 0.34))';

  const html = `
    <div style="position:relative;width:${size}px;height:${size}px;overflow:visible;cursor:pointer;">
      ${pulseHtml}
      <svg width="${size}" height="${size}" viewBox="0 0 36 36" style="position:relative;z-index:2;display:block;filter:${shadow};">
        ${haloSvg}
        <circle cx="18" cy="18" r="13.8" fill="${p.deep}" stroke="${rimColor}" stroke-width="2"/>
        <circle cx="18" cy="17.5" r="11.4" fill="${p.fill}"/>
        <g transform="translate(6.6, 6.4) scale(0.95)">
          ${basilicaGlyphPaths()}
        </g>
      </svg>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'ecclesia-marker-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    tooltipAnchor: [0, -size / 2 - 2],
  });
}

export function createDiscoveryIcon(
  category: DiscoveryCategory,
  options: MarkerVisualOptions = {},
): L.DivIcon {
  const { selected = false, highlighted = false, pulsing = false } = options;
  const size = selected ? 34 : highlighted ? 29 : 25;
  const spec = MARKER_PALETTE.discoveries[category];
  const showPulse = pulsing || highlighted;

  const haloSvg = selected
    ? `<rect x="4.8" y="4.8" width="26.4" height="26.4" rx="5.6" transform="rotate(45 18 18)" fill="none" stroke="#FDE68A" stroke-width="2.3" opacity="0.96"/>`
    : highlighted
      ? `<rect x="5.4" y="5.4" width="25.2" height="25.2" rx="5.2" transform="rotate(45 18 18)" fill="none" stroke="${spec.fill}" stroke-width="1.5" opacity="0.72"/>`
      : '';

  const pulseHtml = showPulse
    ? `<span class="marker-pulse-ring" style="position:absolute;inset:-4px;border-radius:9999px;border:2px solid ${spec.fill};background:${spec.softBg};pointer-events:none;"></span>`
    : '';

  const shadow = selected
    ? 'drop-shadow(0 4px 10px rgba(18, 22, 28, 0.45))'
    : 'drop-shadow(0 2px 4px rgba(18, 22, 28, 0.34))';

  const html = `
    <div style="position:relative;width:${size}px;height:${size}px;overflow:visible;cursor:pointer;">
      ${pulseHtml}
      <svg width="${size}" height="${size}" viewBox="0 0 36 36" style="position:relative;z-index:2;display:block;filter:${shadow};">
        ${haloSvg}
        <rect x="7.4" y="7.4" width="21.2" height="21.2" rx="4.2" transform="rotate(45 18 18)" fill="${spec.fill}" stroke="#FFFDF7" stroke-width="2"/>
        <rect x="9.1" y="9.1" width="17.8" height="17.8" rx="3.1" transform="rotate(45 18 18)" fill="none" stroke="${spec.border}" stroke-width="0.7" opacity="0.5"/>
        <g transform="translate(8.1, 8.1) scale(0.825)">
          ${discoveryGlyphPaths(category)}
        </g>
      </svg>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'ecclesia-marker-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    tooltipAnchor: [0, -size / 2 - 2],
  });
}

export function createScripturePlaceIcon(
  options: ScriptureMarkerVisualOptions = {},
): L.DivIcon {
  const { role = 'chapter-setting', selected = false } = options;
  const isVerse = role === 'verse';
  const width = selected ? 34 : isVerse ? 30 : 25;
  const height = Math.round(width * 1.24);
  const p = MARKER_PALETTE.scripturePlace;
  const bodyFill = isVerse || selected ? p.fill : p.softFill;

  const pulseSize = Math.round(width * 0.92);
  const pulseLeft = Math.round((width - pulseSize) / 2);
  const pulseTop = Math.round(width * 0.06);

  const pulseHtml = isVerse
    ? `<span class="marker-pulse-ring" style="position:absolute;left:${pulseLeft}px;top:${pulseTop}px;width:${pulseSize}px;height:${pulseSize}px;border-radius:9999px;border:2px solid ${p.pulse};background:rgba(29,78,216,0.22);pointer-events:none;"></span>`
    : '';

  const haloSvg = selected
    ? `<circle cx="18" cy="15.5" r="14.2" fill="none" stroke="${p.halo}" stroke-width="2.4" opacity="0.95"/>`
    : '';

  const shadow = selected
    ? 'drop-shadow(0 5px 11px rgba(23, 48, 128, 0.5))'
    : 'drop-shadow(0 2px 5px rgba(20, 36, 88, 0.38))';

  const html = `
    <div style="position:relative;width:${width}px;height:${height}px;overflow:visible;cursor:pointer;">
      ${pulseHtml}
      <svg width="${width}" height="${height}" viewBox="0 0 36 44" style="position:relative;z-index:2;display:block;filter:${shadow};">
        ${haloSvg}
        <path d="M18 3.6c-6.4 0-11.6 5.1-11.6 11.4 0 7.6 9.3 18.8 10.9 20.8a0.9 0.9 0 0 0 1.4 0c1.6-2 10.9-13.2 10.9-20.8C29.6 8.7 24.4 3.6 18 3.6z" fill="${bodyFill}" stroke="#FFFDF7" stroke-width="2.1" stroke-linejoin="round"/>
        <g transform="translate(6, 4.3)">
          ${scripturePinGlyphPaths(role)}
        </g>
      </svg>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'ecclesia-marker-icon',
    iconSize: [width, height],
    iconAnchor: [width / 2, height - 3],
    tooltipAnchor: [0, -height + 4],
  });
}

export function createRouteStopIcon(color: string): L.DivIcon {
  const size = 12;
  const html = `
    <div style="width:${size}px;height:${size}px;cursor:pointer;">
      <svg width="${size}" height="${size}" viewBox="0 0 14 14" style="display:block;filter:drop-shadow(0 1px 2px rgba(20,16,12,0.35));">
        <circle cx="7" cy="7" r="5" fill="#FFFDF7" stroke="${color}" stroke-width="2.6"/>
      </svg>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'ecclesia-marker-icon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    tooltipAnchor: [0, -8],
  });
}

export function createChapterTrailStopIcon(
  stepNumber: number,
  iconAnchor?: [number, number],
): L.DivIcon {
  const size = 18;
  const html = `
    <div style="width:${size}px;height:${size}px;cursor:pointer;">
      <svg width="${size}" height="${size}" viewBox="0 0 20 20" style="display:block;filter:drop-shadow(0 1px 3px rgba(23,48,128,0.45));">
        <circle cx="10" cy="10" r="8.2" fill="#1D4ED8" stroke="#FFFDF7" stroke-width="1.8"/>
        <text x="10" y="13.4" text-anchor="middle" fill="#FFFDF7" font-family="Inter, sans-serif" font-size="9.2" font-weight="700">${stepNumber}</text>
      </svg>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'ecclesia-marker-icon',
    iconSize: [size, size],
    iconAnchor: iconAnchor ?? [size / 2, size / 2],
    tooltipAnchor: [0, -10],
  });
}

export type LegendSwatchKind =
  | 'seven-church'
  | 'other-church'
  | 'scripture-place'
  | DiscoveryCategory;

/**
 * Returns crisp inline SVG markup matching the exact cartographic pins on the map.
 */
export function getLegendSwatchSvg(kind: LegendSwatchKind, size = 20): string {
  if (kind === 'seven-church') {
    const p = MARKER_PALETTE.sevenChurch;
    return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="14.2" fill="${p.deep}" stroke="#FFFDF7" stroke-width="2"/>
      <circle cx="18" cy="17.5" r="11.8" fill="${p.fill}" stroke="${p.innerRing}" stroke-width="0.9"/>
      <g transform="translate(6, 6)">${lampstandGlyphPaths()}</g>
    </svg>`;
  }

  if (kind === 'other-church') {
    const p = MARKER_PALETTE.otherChurch;
    return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="13.8" fill="${p.deep}" stroke="#FFFDF7" stroke-width="2"/>
      <circle cx="18" cy="17.5" r="11.4" fill="${p.fill}"/>
      <g transform="translate(6.6, 6.4) scale(0.95)">${basilicaGlyphPaths()}</g>
    </svg>`;
  }

  if (kind === 'scripture-place') {
    const p = MARKER_PALETTE.scripturePlace;
    return `<svg width="${size}" height="${size}" viewBox="0 0 36 44" aria-hidden="true">
      <path d="M18 3.6c-6.4 0-11.6 5.1-11.6 11.4 0 7.6 9.3 18.8 10.9 20.8a0.9 0.9 0 0 0 1.4 0c1.6-2 10.9-13.2 10.9-20.8C29.6 8.7 24.4 3.6 18 3.6z" fill="${p.fill}" stroke="#FFFDF7" stroke-width="2.1" stroke-linejoin="round"/>
      <g transform="translate(6, 4.3)">${scripturePinGlyphPaths('verse')}</g>
    </svg>`;
  }

  const spec = MARKER_PALETTE.discoveries[kind];
  return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" aria-hidden="true">
    <rect x="7.4" y="7.4" width="21.2" height="21.2" rx="4.2" transform="rotate(45 18 18)" fill="${spec.fill}" stroke="#FFFDF7" stroke-width="2"/>
    <g transform="translate(8.1, 8.1) scale(0.825)">${discoveryGlyphPaths(kind)}</g>
  </svg>`;
}
