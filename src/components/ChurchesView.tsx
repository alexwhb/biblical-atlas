import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  Crown,
  ExternalLink,
  Landmark,
  MapPin,
  Maximize2,
  RotateCcw,
  Route,
  ScrollText,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { CHURCHES, CHURCH_BY_ID, CHURCH_GROUP_META } from '../data/churches';
import { DISCOVERY_BY_ID, DISCOVERY_CATEGORY_META } from '../data/archaeology';
import { ROUTE_BY_ID } from '../data/routes';
import { getChurchMedia } from '../data/mediaCatalog';
import { getChurchEnrichment } from '../data/churchEnrichment';
import { ImageLightbox } from './ImageLightbox';
import type {
  Church,
  ChurchGroup,
  CitationSourceType,
  ExternalCitation,
  KeyFact,
  MediaAsset,
  ScriptureRef,
} from '../types/atlas';

export interface ChurchesViewProps {
  onSelectChurch: (churchId: string) => void;
  onViewOnMap: (church: Church) => void;
  onReadScripture: (ref: { bookId: string; chapter: number; verse?: number }) => void;
  onSelectDiscovery: (discoveryId: string) => void;
  selectedChurchId?: string | null;
}

type SortMode = 'chronological' | 'alphabetical' | 'archaeology' | 'scripture';
type GroupFilter = ChurchGroup | 'all';

const SEVEN_CHURCHES_ORDER = [
  'ephesus',
  'smyrna',
  'pergamum',
  'thyatira',
  'sardis',
  'philadelphia',
  'laodicea',
] as const;

const GROUP_ORDER: ChurchGroup[] = [
  'seven-churches',
  'apostolic-judea',
  'syria-cyprus',
  'asia-minor-pauline',
  'macedonia-achaia',
  'italy-diaspora',
];

const GROUP_STYLES: Record<
  ChurchGroup,
  {
    pillLabel: string;
    shortBadge: string;
    accent: string;
    softBg: string;
    softBorder: string;
    text: string;
  }
> = {
  'seven-churches': {
    pillLabel: 'Seven Churches of Revelation',
    shortBadge: 'Seven Churches',
    accent: '#B8860B',
    softBg: 'rgba(184, 134, 11, 0.10)',
    softBorder: 'rgba(184, 134, 11, 0.30)',
    text: '#8A6406',
  },
  'apostolic-judea': {
    pillLabel: 'Judea, Samaria & Galilee',
    shortBadge: 'Judea & Galilee',
    accent: '#8C2F39',
    softBg: 'rgba(140, 47, 57, 0.09)',
    softBorder: 'rgba(140, 47, 57, 0.28)',
    text: '#7B2630',
  },
  'syria-cyprus': {
    pillLabel: 'Syria, Phoenicia & Cyprus',
    shortBadge: 'Syria & Cyprus',
    accent: '#0F766E',
    softBg: 'rgba(15, 118, 110, 0.09)',
    softBorder: 'rgba(15, 118, 110, 0.28)',
    text: '#0E645D',
  },
  'asia-minor-pauline': {
    pillLabel: 'Asia Minor & Pauline',
    shortBadge: 'Asia Minor',
    accent: '#4338CA',
    softBg: 'rgba(67, 56, 202, 0.09)',
    softBorder: 'rgba(67, 56, 202, 0.26)',
    text: '#3930AE',
  },
  'macedonia-achaia': {
    pillLabel: 'Macedonia & Achaia',
    shortBadge: 'Macedonia & Achaia',
    accent: '#1D4ED8',
    softBg: 'rgba(29, 78, 216, 0.09)',
    softBorder: 'rgba(29, 78, 216, 0.26)',
    text: '#1B44B8',
  },
  'italy-diaspora': {
    pillLabel: 'Italy, Crete & Diaspora',
    shortBadge: 'Italy & Diaspora',
    accent: '#92400E',
    softBg: 'rgba(146, 64, 14, 0.09)',
    softBorder: 'rgba(146, 64, 14, 0.28)',
    text: '#7E360C',
  },
};

const CONFIDENCE_META: Record<
  Church['confidence'],
  { label: string; dotColor: string; description: string }
> = {
  certain: {
    label: 'Certain',
    dotColor: '#0F766E',
    description: 'Site location and apostolic church presence are historically and geographically certain.',
  },
  probable: {
    label: 'Probable',
    dotColor: '#B8860B',
    description: 'Strongly supported by New Testament evidence and ancient geography.',
  },
  traditional: {
    label: 'Traditional',
    dotColor: '#8A7F70',
    description: 'Identified via early patristic tradition or scholarly geographic inference.',
  },
};

function toScriptureTarget(ref: ScriptureRef) {
  return {
    bookId: ref.bookId,
    chapter: ref.chapter,
    verse: ref.verseStart,
  };
}

interface LightboxState {
  media: MediaAsset;
  title: string;
  subtitle?: string;
}

const CITATION_PILL_STYLES: Record<
  CitationSourceType,
  { dot: string; border: string; hoverBg: string; text: string }
> = {
  museum: {
    dot: '#0F766E',
    border: 'border-[#C4DDD9]',
    hoverBg: 'hover:border-[#0F766E]/55 hover:bg-[#EFF7F6]',
    text: 'text-[#0E5953]',
  },
  unesco: {
    dot: '#B8860B',
    border: 'border-[#E2CA8C]',
    hoverBg: 'hover:border-[#B8860B]/60 hover:bg-[#FDF6E3]',
    text: 'text-[#7A5704]',
  },
  'primary-source': {
    dot: '#92400E',
    border: 'border-[#E3C8A8]',
    hoverBg: 'hover:border-[#92400E]/55 hover:bg-[#FBF3E8]',
    text: 'text-[#7D360C]',
  },
  'excavation-report': {
    dot: '#15803D',
    border: 'border-[#BCE0CA]',
    hoverBg: 'hover:border-[#15803D]/50 hover:bg-[#EEF7F2]',
    text: 'text-[#166534]',
  },
  encyclopedia: {
    dot: '#4338CA',
    border: 'border-[#C9CEE8]',
    hoverBg: 'hover:border-[#4338CA]/50 hover:bg-[#F1F3FA]',
    text: 'text-[#3730A3]',
  },
  reference: {
    dot: '#7D7263',
    border: 'border-[#DDD3C0]',
    hoverBg: 'hover:border-[#9E907C] hover:bg-[#F2EBE0]',
    text: 'text-[#4B4339]',
  },
};

function formatSourcePillLabel(citation: ExternalCitation): string {
  const raw = (citation.publisher || citation.title).trim();
  if (/unesco/i.test(raw)) return 'UNESCO';
  if (/wikipedia/i.test(raw)) return 'Wikipedia';
  if (/britannica/i.test(raw)) return 'Britannica';
  if (/bible odyssey/i.test(raw)) return 'Bible Odyssey';
  if (/livius\.org/i.test(raw)) return 'Livius.org';
  if (/openbible/i.test(raw)) return 'OpenBible.info';
  if (/biblical archaeology society/i.test(raw)) return 'BAS Library';
  if (/ascsa|american school of classical studies/i.test(raw)) return 'ASCSA';
  if (/ignatius of antioch/i.test(raw)) return 'Ignatius';
  if (/eusebius/i.test(raw)) return 'Eusebius';
  if (/polycarp/i.test(raw)) return 'Polycarp';
  if (/clement of rome/i.test(raw)) return 'Clement of Rome';
  if (/church of smyrna/i.test(raw)) return 'Church of Smyrna';
  if (/harvard.*cornell/i.test(raw)) return 'Harvard / Cornell';
  if (/georgetown/i.test(raw)) return 'Georgetown Classics';
  if (/israel museum/i.test(raw)) return 'Israel Museum';
  if (/british museum/i.test(raw)) return 'British Museum';
  if (/louvre/i.test(raw)) return 'Louvre';
  if (/perseus/i.test(raw)) return 'Perseus';
  if (/world history encyclopedia/i.test(raw)) return 'World History';
  if (/new advent|catholic encyclopedia/i.test(raw)) return 'New Advent';
  if (/pleiades/i.test(raw)) return 'Pleiades';
  if (/bibleplaces/i.test(raw)) return 'BiblePlaces';
  return raw.replace(/^The\s+/i, '');
}

function computePlacardSpans(facts: KeyFact[], wideThreshold = 38): (1 | 2)[] {
  const spans: (1 | 2)[] = facts.map((fact) =>
    fact.value.length > wideThreshold ? 2 : 1,
  );
  let col = 0;
  for (let i = 0; i < spans.length; i += 1) {
    if (spans[i] === 2) {
      if (col === 1 && i > 0) {
        spans[i - 1] = 2;
      }
      col = 0;
    } else {
      col = (col + 1) % 2;
    }
  }
  if (col === 1 && spans.length > 0) {
    spans[spans.length - 1] = 2;
  }
  return spans;
}

function CardKeyFactsStrip({
  facts,
  ariaLabel,
  className = 'mt-3',
}: {
  facts: KeyFact[];
  ariaLabel: string;
  className?: string;
}) {
  if (facts.length === 0) return null;

  const spans = computePlacardSpans(facts, 38);
  const allFullWidth = spans.every((span) => span === 2);

  if (allFullWidth) {
    return (
      <dl
        aria-label={ariaLabel}
        className={`${className} divide-y divide-[#EAE2D3] overflow-hidden rounded-xl border border-[#E6DEC9] bg-[#F7F2E7] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]`}
      >
        {facts.map((fact, idx) => (
          <div key={`${fact.label}-${idx}`} className="px-2.5 py-1.5">
            <dt className="truncate text-[9.5px] font-semibold uppercase tracking-[0.11em] text-[#8A7F70]">
              {fact.label}
            </dt>
            <dd
              title={fact.value}
              className="mt-0.5 line-clamp-2 text-[11.5px] font-medium leading-snug text-[#26211C]"
            >
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl aria-label={ariaLabel} className={`${className} grid grid-cols-2 gap-1.5`}>
      {facts.map((fact, idx) => (
        <div
          key={`${fact.label}-${idx}`}
          className={`rounded-lg border border-[#E6DEC9] bg-[#F7F2E7] px-2.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] ${
            spans[idx] === 2 ? 'col-span-2' : ''
          }`}
        >
          <dt className="truncate text-[9.5px] font-semibold uppercase tracking-[0.11em] text-[#8A7F70]">
            {fact.label}
          </dt>
          <dd
            title={fact.value}
            className="mt-0.5 line-clamp-2 text-[11.5px] font-medium leading-snug text-[#26211C]"
          >
            {fact.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ExternalSourcePill({ citation }: { citation: ExternalCitation }) {
  const style = CITATION_PILL_STYLES[citation.type] ?? CITATION_PILL_STYLES.reference;
  const shortLabel = formatSourcePillLabel(citation);
  const tooltip = citation.note
    ? `${citation.title} — ${citation.publisher}: ${citation.note}`
    : `${citation.title} — ${citation.publisher}`;

  return (
    <a
      href={citation.url}
      target="_blank"
      rel="noopener noreferrer"
      title={tooltip}
      className={`inline-flex max-w-[165px] items-center gap-1.5 rounded-md border bg-[#F8F5EE] px-2 py-0.5 text-[10.5px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B]/60 ${style.border} ${style.hoverBg} ${style.text}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ backgroundColor: style.dot }}
      />
      <span className="truncate">{shortLabel}</span>
      <ExternalLink className="h-2.5 w-2.5 shrink-0 opacity-70" />
    </a>
  );
}

function ChurchSitePhoto({
  media,
  title,
  variant,
  province,
  foundedDate,
  onInspect,
  onError,
}: {
  media: MediaAsset;
  title: string;
  variant: 'spotlight' | 'directory';
  province?: string;
  foundedDate?: string;
  onInspect: () => void;
  onError: () => void;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [media.src]);

  const creditTooltip = media.credit
    ? `Inspect photograph · ${media.credit}${media.license ? ` (${media.license})` : ''}`
    : `Inspect photograph: ${title}`;

  if (variant === 'spotlight') {
    return (
      <button
        type="button"
        onClick={onInspect}
        title={creditTooltip}
        aria-label={`Zoom site photograph of ${title}`}
        className="group/photo relative block h-28 w-full shrink-0 overflow-hidden border-b border-[#E5D3A5] bg-[#EAE1CD] text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8860B]"
      >
        {!loaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#F2E9D4] via-[#E8DCBF] to-[#F2E9D4]"
          />
        )}
        <img
          ref={imgRef}
          src={media.src}
          alt={media.alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={onError}
          className={`h-full w-full object-cover transition-all duration-500 ease-out group-hover/photo:scale-[1.05] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14110E]/64 via-[#14110E]/12 to-[#14110E]/20 transition-opacity duration-300 group-hover/photo:from-[#14110E]/74"
        />
        <span className="pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1 rounded-full border border-[#FCF9F2]/30 bg-[#14110E]/68 px-2 py-0.5 text-[10px] font-medium text-[#FCF9F2] shadow-xs backdrop-blur-sm opacity-85 transition-all duration-200 group-hover/photo:opacity-100 group-hover/photo:border-[#D4A537]/75 group-hover/photo:bg-[#14110E]/88">
          <Maximize2 className="h-2.5 w-2.5 text-[#EBD08A]" />
          <span>Zoom</span>
        </span>
        {media.credit && (
          <span
            title={`Photo: ${media.credit}${media.license ? ` (${media.license})` : ''}`}
            className="pointer-events-none absolute right-2 bottom-2 inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#FCF9F2]/22 bg-[#14110E]/58 text-[#EDE5D6] backdrop-blur-sm opacity-75 transition-opacity group-hover/photo:opacity-100"
          >
            <Camera className="h-2.5 w-2.5" />
          </span>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onInspect}
      title={creditTooltip}
      aria-label={`Zoom site photograph of ${title}`}
      className="group/photo relative block h-40 w-full shrink-0 overflow-hidden border-b border-[#E6DEC9] bg-[#EAE2D3] text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8860B]"
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#EFE9DC] via-[#E5DCC9] to-[#EFE9DC]"
        />
      )}
      <img
        ref={imgRef}
        src={media.src}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={onError}
        className={`h-full w-full object-cover transition-all duration-500 ease-out group-hover/photo:scale-[1.04] ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14110E]/78 via-[#14110E]/16 to-[#14110E]/22 transition-opacity duration-300 group-hover/photo:from-[#14110E]/84"
      />

      {/* Top-Right Hover Zoom Cue */}
      <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-[#FCF9F2]/30 bg-[#14110E]/68 px-2.5 py-1 text-[10.5px] font-medium text-[#FCF9F2] shadow-sm backdrop-blur-sm opacity-85 transition-all duration-200 group-hover/photo:opacity-100 group-hover/photo:border-[#D4A537]/75 group-hover/photo:bg-[#14110E]/90">
        <Maximize2 className="h-3 w-3 text-[#EBD08A]" />
        <span>Zoom</span>
      </span>

      {/* Bottom-Left Roman Province & Founded Date Overlay */}
      {(province || foundedDate) && (
        <div className="pointer-events-none absolute right-11 bottom-2.5 left-2.5 flex items-center">
          <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#FCF9F2]/22 bg-[#14110E]/72 px-2.5 py-1 text-[10.5px] font-medium text-[#FAF6ED] shadow-sm backdrop-blur-sm">
            {province && <span className="truncate">{province}</span>}
            {province && foundedDate && (
              <span aria-hidden="true" className="text-[#D4A537]">
                ·
              </span>
            )}
            {foundedDate && (
              <span className="shrink-0 font-mono text-[#EBD08A]">{foundedDate}</span>
            )}
          </span>
        </div>
      )}

      {/* Bottom-Right Photographer Credit Cue */}
      {media.credit && (
        <span
          title={`Photo: ${media.credit}${media.license ? ` (${media.license})` : ''}`}
          className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#FCF9F2]/22 bg-[#14110E]/62 text-[#E8DFCE] backdrop-blur-sm opacity-75 transition-opacity duration-200 group-hover/photo:opacity-100"
        >
          <Camera className="h-3 w-3" />
        </span>
      )}
    </button>
  );
}

export function ChurchesView({
  onSelectChurch,
  onViewOnMap,
  onReadScripture,
  onSelectDiscovery,
  selectedChurchId,
}: ChurchesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<GroupFilter>('all');
  const [sortMode, setSortMode] = useState<SortMode>('chronological');
  const [onlyWithEpistles, setOnlyWithEpistles] = useState(false);
  const [onlyWithArchaeology, setOnlyWithArchaeology] = useState(false);
  const [showSevenStrip, setShowSevenStrip] = useState(true);
  const [expandedArchIds, setExpandedArchIds] = useState<Record<string, boolean>>({});
  const [expandedRefIds, setExpandedRefIds] = useState<Record<string, boolean>>({});
  const [lightboxState, setLightboxState] = useState<LightboxState | null>(null);

  const circuitRailRef = useRef<HTMLDivElement | null>(null);

  const handleInspectPhoto = (
    church: Church,
    media: MediaAsset,
    customSubtitle?: string,
  ) => {
    const groupStyle = GROUP_STYLES[church.group];
    setLightboxState({
      media,
      title: church.name,
      subtitle:
        customSubtitle ??
        `${groupStyle.shortBadge} · ${church.province} · ${church.foundedDate}`,
    });
  };

  const stats = useMemo(() => {
    const provinces = new Set<string>();
    const countries = new Set<string>();
    const linkedDiscoveries = new Set<string>();
    let withEpistles = 0;
    let withArchaeology = 0;
    const byGroup: Record<ChurchGroup, number> = {
      'seven-churches': 0,
      'apostolic-judea': 0,
      'syria-cyprus': 0,
      'asia-minor-pauline': 0,
      'macedonia-achaia': 0,
      'italy-diaspora': 0,
    };

    for (const church of CHURCHES) {
      byGroup[church.group] += 1;
      provinces.add(church.province);
      countries.add(church.country);
      if ((church.epistlesTo?.length ?? 0) + (church.epistlesFrom?.length ?? 0) > 0) {
        withEpistles += 1;
      }
      if (church.discoveryIds.length > 0) {
        withArchaeology += 1;
        for (const id of church.discoveryIds) {
          if (DISCOVERY_BY_ID[id]) {
            linkedDiscoveries.add(id);
          }
        }
      }
    }

    return {
      total: CHURCHES.length,
      sevenCount: byGroup['seven-churches'],
      provinceCount: provinces.size,
      countryCount: countries.size,
      linkedDiscoveryCount: linkedDiscoveries.size,
      withEpistles,
      withArchaeology,
      byGroup,
    };
  }, []);

  const sevenChurches = useMemo(() => {
    return SEVEN_CHURCHES_ORDER.map((id) => CHURCH_BY_ID[id]).filter(
      (church): church is Church => Boolean(church),
    );
  }, []);

  const revelationRoute = ROUTE_BY_ID['revelation-seven-churches'];

  const filteredChurches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = CHURCHES.filter((church) => {
      if (activeGroup !== 'all' && church.group !== activeGroup) {
        return false;
      }
      if (onlyWithEpistles) {
        const epistleCount =
          (church.epistlesTo?.length ?? 0) + (church.epistlesFrom?.length ?? 0);
        if (epistleCount === 0) return false;
      }
      if (onlyWithArchaeology && church.discoveryIds.length === 0) {
        return false;
      }
      if (q) {
        const haystack = [
          church.name,
          church.ancientName,
          church.modernName,
          church.country,
          church.province,
          church.region,
          church.foundedDate,
          church.summary,
          church.significance,
          ...church.keyFigures,
          ...(church.epistlesTo ?? []),
          ...(church.epistlesFrom ?? []),
          ...church.geoAliases,
          ...church.scriptureRefs.map((r) => r.label),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortMode) {
        case 'chronological':
          return a.foundedYearSort - b.foundedYearSort || a.name.localeCompare(b.name);
        case 'alphabetical':
          return a.name.localeCompare(b.name);
        case 'archaeology':
          return (
            b.discoveryIds.length - a.discoveryIds.length ||
            a.foundedYearSort - b.foundedYearSort ||
            a.name.localeCompare(b.name)
          );
        case 'scripture':
          return (
            b.scriptureRefs.length - a.scriptureRefs.length ||
            a.foundedYearSort - b.foundedYearSort ||
            a.name.localeCompare(b.name)
          );
      }
    });
  }, [searchQuery, activeGroup, sortMode, onlyWithEpistles, onlyWithArchaeology]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    activeGroup !== 'all' ||
    onlyWithEpistles ||
    onlyWithArchaeology;

  const isFeaturedEligible = activeGroup === 'all' || activeGroup === 'seven-churches';

  const resetFilters = () => {
    setSearchQuery('');
    setActiveGroup('all');
    setOnlyWithEpistles(false);
    setOnlyWithArchaeology(false);
    setSortMode('chronological');
  };

  const toggleArchExpand = (churchId: string) => {
    setExpandedArchIds((prev) => ({ ...prev, [churchId]: !prev[churchId] }));
  };

  const toggleRefExpand = (churchId: string) => {
    setExpandedRefIds((prev) => ({ ...prev, [churchId]: !prev[churchId] }));
  };

  const scrollCircuitRail = (direction: 'left' | 'right') => {
    const el = circuitRailRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -340 : 340,
      behavior: 'smooth',
    });
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F8F5EE] text-[#1F1C18]">
      <div className="mx-auto max-w-[1440px] space-y-7 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* ================================================================
            HERO SUMMARY HEADER
           ================================================================ */}
        <header className="relative overflow-hidden rounded-2xl border border-[#E4DCCB] bg-[#FCF9F2] shadow-[0_10px_30px_-18px_rgba(31,28,24,0.16)]">
          <div
            className="h-1 w-full"
            style={{
              background:
                'linear-gradient(90deg, #B8860B 0%, #8C2F39 42%, #0F766E 76%, #4338CA 100%)',
            }}
          />
          <div className="px-6 py-6 sm:px-8 sm:py-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A6406]">
                  <Sparkles className="h-3.5 w-3.5 text-[#B8860B]" />
                  <span>Apostolic Ecclesiastical Directory · c. AD 30–95</span>
                </div>
                <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1F1C18] sm:text-4xl">
                  Churches of the Bible
                </h1>
                <p className="font-serif text-[15px] leading-relaxed text-[#5C5348] sm:text-base">
                  A scholarly gazetteer of the earliest Christian assemblies from Pentecost in
                  Jerusalem across the Roman roads of Syria, Anatolia, Macedonia, Achaia, and
                  Italy—linking each congregation to its epistles, Scripture passages, and
                  archaeological record.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onReadScripture({ bookId: 'revelation', chapter: 2, verse: 1 })
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4B46A] bg-[#FAF2DD] px-3.5 py-2 text-xs font-semibold text-[#7A5704] transition-colors hover:bg-[#F4E6C1] cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#B8860B]" />
                  <span>Read Rev 2–3 Letters</span>
                </button>
                <button
                  type="button"
                  onClick={() => onReadScripture({ bookId: 'acts', chapter: 2, verse: 1 })}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#DFD5C3] bg-[#F5EFE3] px-3.5 py-2 text-xs font-medium text-[#3D362D] transition-colors hover:bg-[#ECE4D4] cursor-pointer"
                >
                  <Compass className="h-3.5 w-3.5 text-[#8C2F39]" />
                  <span>Start in Acts 2</span>
                </button>
              </div>
            </div>

            {/* Live Stats Ledger */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#EAE2D3] pt-5 sm:gap-4 lg:grid-cols-4">
              <div className="rounded-xl border border-[#EAE2D3] bg-[#F8F4EA]/75 px-4 py-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-2xl font-semibold text-[#1F1C18]">
                    {stats.total}
                  </span>
                  <span className="text-[11px] font-medium text-[#8C2F39]">
                    {stats.countryCount} Countries
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#6B6256]">
                  Biblical Churches Cataloged
                </p>
              </div>

              <div className="rounded-xl border border-[#E5D3A3]/70 bg-[#FBF5E4]/80 px-4 py-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-2xl font-semibold text-[#8A6406]">
                    {stats.sevenCount}
                  </span>
                  <span className="text-[11px] font-medium text-[#B8860B]">Rev 2–3</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#6B6256]">
                  Seven Churches of Revelation
                </p>
              </div>

              <div className="rounded-xl border border-[#EAE2D3] bg-[#F8F4EA]/75 px-4 py-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-2xl font-semibold text-[#1F1C18]">
                    {stats.provinceCount}
                  </span>
                  <span className="text-[11px] font-medium text-[#4338CA]">
                    {stats.withEpistles} w/ Epistles
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#6B6256]">
                  Roman Provinces Represented
                </p>
              </div>

              <div className="rounded-xl border border-[#EAE2D3] bg-[#F8F4EA]/75 px-4 py-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-2xl font-semibold text-[#0F766E]">
                    {stats.linkedDiscoveryCount}
                  </span>
                  <span className="text-[11px] font-medium text-[#0F766E]">
                    {stats.withArchaeology} Sites
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#6B6256]">
                  Linked Excavations &amp; Inscriptions
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* ================================================================
            FEATURED STRIP: SEVEN CHURCHES OF REVELATION (POSTAL CIRCUIT)
           ================================================================ */}
        {isFeaturedEligible && (
          <section
            aria-label="The Seven Churches of Revelation"
            className="overflow-hidden rounded-2xl border border-[#DEC792] bg-gradient-to-br from-[#FBF4E2] via-[#FCF9F2] to-[#FAF3E1] shadow-[0_12px_32px_-20px_rgba(184,134,11,0.35)]"
          >
            <div className="flex flex-col gap-3 border-b border-[#E9D8AE] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4B46A] bg-[#B8860B]/12 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#8A6406]">
                    <Crown className="h-3 w-3 text-[#B8860B]" />
                    Featured Spotlight
                  </span>
                  <span className="font-mono text-[11px] text-[#7D6A46]">
                    Imperial Roman Postal Circuit · {revelationRoute?.era ?? 'c. AD 95'}
                  </span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[#1F1C18]">
                  The Seven Churches of Revelation
                </h2>
                <p className="max-w-3xl font-serif text-[13.5px] leading-relaxed text-[#5E523F]">
                  {revelationRoute?.description ??
                    CHURCH_GROUP_META['seven-churches'].description}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {activeGroup === 'all' && (
                  <button
                    type="button"
                    onClick={() => setActiveGroup('seven-churches')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D7BC7E] bg-[#FCF9F2] px-3 py-1.5 text-xs font-medium text-[#7A5704] transition-colors hover:bg-[#F5E9CB] cursor-pointer"
                  >
                    <span>Focus Seven</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    onReadScripture({ bookId: 'revelation', chapter: 2, verse: 1 })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#8A6406] px-3 py-1.5 text-xs font-semibold text-[#FCF9F2] transition-colors hover:bg-[#735305] cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Read Rev 2–3</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowSevenStrip((v) => !v)}
                  aria-expanded={showSevenStrip}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#DEC99A] bg-[#FCF9F2]/90 px-2.5 py-1.5 text-xs font-medium text-[#6B5B3E] transition-colors hover:bg-[#F4EAD2] cursor-pointer"
                >
                  <span>{showSevenStrip ? 'Hide Strip' : 'Show Strip'}</span>
                  {showSevenStrip ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {showSevenStrip && (
              <div className="px-5 py-4 sm:px-6">
                {/* Clockwise Postal Sequence Ribbon */}
                <div className="mb-3.5 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#736247]">
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#EFE4C7]/75 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#7A5704]">
                      <Route className="h-3 w-3 text-[#B8860B]" />
                      Patmos
                    </span>
                    {sevenChurches.map((church, idx) => {
                      const isSelected = selectedChurchId === church.id;
                      return (
                        <div key={church.id} className="inline-flex items-center gap-1.5">
                          <span className="text-[#C5AA6E]">→</span>
                          <button
                            type="button"
                            onClick={() => onSelectChurch(church.id)}
                            className={`rounded-md px-1.5 py-0.5 transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#8A6406] text-[#FCF9F2]'
                                : 'hover:bg-[#EFE4C7] hover:text-[#1F1C18]'
                            }`}
                          >
                            <span className="font-mono text-[10px] opacity-75">
                              {idx + 1}.
                            </span>{' '}
                            {church.name}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
                    <button
                      type="button"
                      onClick={() => scrollCircuitRail('left')}
                      aria-label="Scroll Seven Churches left"
                      className="rounded-lg border border-[#DFCCA1] bg-[#FCF9F2] p-1.5 text-[#7A5704] transition-colors hover:bg-[#F3E7C8] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollCircuitRail('right')}
                      aria-label="Scroll Seven Churches right"
                      className="rounded-lg border border-[#DFCCA1] bg-[#FCF9F2] p-1.5 text-[#7A5704] transition-colors hover:bg-[#F3E7C8] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Horizontal Postal Circuit Showcase Rail */}
                <div
                  ref={circuitRailRef}
                  className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2"
                >
                  {sevenChurches.map((church, idx) => (
                    <SevenChurchSpotlightCard
                      key={church.id}
                      church={church}
                      index={idx}
                      isSelected={selectedChurchId === church.id}
                      onSelectChurch={onSelectChurch}
                      onViewOnMap={onViewOnMap}
                      onReadScripture={onReadScripture}
                      onInspectPhoto={handleInspectPhoto}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* ================================================================
            FILTER & SEARCH CONTROLS
           ================================================================ */}
        <section
          aria-label="Filter and search churches"
          className="rounded-2xl border border-[#E4DCCB] bg-[#FCF9F2] p-4 shadow-[0_6px_22px_-16px_rgba(31,28,24,0.14)] sm:p-5"
        >
          {/* Row 1: Search + Quick Toggles + Sort */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A7F70]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search churches, ancient or modern names, provinces, apostles, epistles…"
                aria-label="Search biblical churches"
                className="w-full rounded-xl border border-[#DDD3C0] bg-[#F8F5EE] py-2.5 pr-9 pl-10 text-sm text-[#1F1C18] placeholder:text-[#8E8374] focus:border-[#B8860B] focus:bg-[#FCF9F2] focus:outline-none focus:ring-2 focus:ring-[#B8860B]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[#7D7264] hover:bg-[#EAE2D3] hover:text-[#1F1C18] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={onlyWithEpistles}
                onClick={() => setOnlyWithEpistles((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  onlyWithEpistles
                    ? 'border-[#8C2F39] bg-[#8C2F39] text-[#FCF9F2]'
                    : 'border-[#DDD3C0] bg-[#F8F5EE] text-[#4E463C] hover:border-[#C9BFA9] hover:bg-[#F2ECE0]'
                }`}
              >
                <ScrollText className="h-3.5 w-3.5" />
                <span>With Epistles</span>
                <span
                  className={`font-mono text-[10.5px] ${
                    onlyWithEpistles ? 'text-[#FCF9F2]/80' : 'text-[#8A7F70]'
                  }`}
                >
                  {stats.withEpistles}
                </span>
              </button>

              <button
                type="button"
                aria-pressed={onlyWithArchaeology}
                onClick={() => setOnlyWithArchaeology((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  onlyWithArchaeology
                    ? 'border-[#0F766E] bg-[#0F766E] text-[#FCF9F2]'
                    : 'border-[#DDD3C0] bg-[#F8F5EE] text-[#4E463C] hover:border-[#C9BFA9] hover:bg-[#F2ECE0]'
                }`}
              >
                <Landmark className="h-3.5 w-3.5" />
                <span>With Archaeology</span>
                <span
                  className={`font-mono text-[10.5px] ${
                    onlyWithArchaeology ? 'text-[#FCF9F2]/80' : 'text-[#8A7F70]'
                  }`}
                >
                  {stats.withArchaeology}
                </span>
              </button>

              {/* Sort Segmented Select */}
              <div className="inline-flex items-center rounded-xl border border-[#DDD3C0] bg-[#F4EFE4] p-0.5">
                {(
                  [
                    { id: 'chronological', label: 'Founded' },
                    { id: 'alphabetical', label: 'A–Z' },
                    { id: 'archaeology', label: 'Most Finds' },
                    { id: 'scripture', label: 'Most Refs' },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={sortMode === option.id}
                    onClick={() => setSortMode(option.id)}
                    className={`rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium transition-colors cursor-pointer ${
                      sortMode === option.id
                        ? 'bg-[#FCF9F2] text-[#1F1C18] shadow-xs'
                        : 'text-[#6B6256] hover:text-[#1F1C18]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Regional Group Pills */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#EFE8DA] pt-3.5">
            <button
              type="button"
              aria-pressed={activeGroup === 'all'}
              onClick={() => setActiveGroup('all')}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                activeGroup === 'all'
                  ? 'border-[#1F1C18] bg-[#1F1C18] text-[#FAF6ED] shadow-xs'
                  : 'border-[#DFD5C3] bg-[#F8F5EE] text-[#4E463C] hover:border-[#C8BBA3] hover:bg-[#F1EAE0]'
              }`}
            >
              <span>All {stats.total}</span>
            </button>

            {GROUP_ORDER.map((groupId) => {
              const style = GROUP_STYLES[groupId];
              const count = stats.byGroup[groupId];
              const isActive = activeGroup === groupId;

              return (
                <button
                  key={groupId}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveGroup(groupId)}
                  style={
                    isActive
                      ? {
                          backgroundColor: style.accent,
                          borderColor: style.accent,
                          color: '#FCF9F2',
                        }
                      : undefined
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'shadow-xs'
                      : 'border-[#DFD5C3] bg-[#F8F5EE] text-[#4B4339] hover:border-[#C8BBA3] hover:bg-[#F2ECE0]'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: isActive ? '#FCF9F2' : style.accent,
                    }}
                  />
                  <span>{style.pillLabel}</span>
                  <span
                    className={`font-mono text-[10.5px] ${
                      isActive ? 'text-[#FCF9F2]/85' : 'text-[#8A7F70]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Results Status Line */}
          <div className="mt-3.5 flex flex-col gap-2 border-t border-[#EFE8DA] pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-[#5E554A]">
                Showing{' '}
                <span className="font-mono font-semibold text-[#1F1C18]">
                  {filteredChurches.length}
                </span>{' '}
                of <span className="font-mono">{stats.total}</span> biblical churches
                {activeGroup !== 'all' && (
                  <span> · {GROUP_STYLES[activeGroup].pillLabel}</span>
                )}
              </p>
              {activeGroup !== 'all' && (
                <p className="font-serif text-[13px] italic text-[#6B6256]">
                  {CHURCH_GROUP_META[activeGroup].description}
                </p>
              )}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#DDD3C0] bg-[#F5EFE3] px-2.5 py-1 text-xs font-medium text-[#5A5044] transition-colors hover:bg-[#EBE2D1] hover:text-[#1F1C18] sm:self-auto cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </section>

        {/* ================================================================
            CHURCH CARDS GRID
           ================================================================ */}
        {filteredChurches.length === 0 ? (
          <div className="rounded-2xl border border-[#E4DCCB] bg-[#FCF9F2] px-6 py-14 text-center">
            <Compass className="mx-auto h-9 w-9 text-[#B8A88D]" />
            <h3 className="mt-3 font-display text-2xl font-semibold text-[#1F1C18]">
              No matching congregations found
            </h3>
            <p className="mx-auto mt-1.5 max-w-md font-serif text-sm text-[#6B6256]">
              Try adjusting your search query or clearing the regional, epistle, or
              archaeology filters to browse all 50 New Testament churches.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#1F1C18] px-4 py-2 text-xs font-semibold text-[#FAF6ED] transition-colors hover:bg-[#3A332B] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Show All {stats.total} Churches</span>
            </button>
          </div>
        ) : (
          <section
            aria-label="Biblical Churches Directory"
            className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredChurches.map((church) => (
              <ChurchDirectoryCard
                key={church.id}
                church={church}
                isSelected={selectedChurchId === church.id}
                isArchExpanded={Boolean(expandedArchIds[church.id])}
                isRefsExpanded={Boolean(expandedRefIds[church.id])}
                onToggleArchExpand={() => toggleArchExpand(church.id)}
                onToggleRefExpand={() => toggleRefExpand(church.id)}
                onSelectChurch={onSelectChurch}
                onViewOnMap={onViewOnMap}
                onReadScripture={onReadScripture}
                onSelectDiscovery={onSelectDiscovery}
                onInspectPhoto={handleInspectPhoto}
              />
            ))}
          </section>
        )}
      </div>

      <ImageLightbox
        media={lightboxState?.media ?? null}
        title={lightboxState?.title}
        subtitle={lightboxState?.subtitle}
        onClose={() => setLightboxState(null)}
      />
    </div>
  );
}

/* ============================================================================
   SEVEN CHURCHES OF REVELATION SPOTLIGHT CARD
   ============================================================================ */

interface SevenChurchSpotlightCardProps {
  church: Church;
  index: number;
  isSelected: boolean;
  onSelectChurch: (churchId: string) => void;
  onViewOnMap: (church: Church) => void;
  onReadScripture: (ref: { bookId: string; chapter: number; verse?: number }) => void;
  onInspectPhoto: (church: Church, media: MediaAsset, customSubtitle?: string) => void;
}

function SevenChurchSpotlightCard({
  church,
  index,
  isSelected,
  onSelectChurch,
  onViewOnMap,
  onReadScripture,
  onInspectPhoto,
}: SevenChurchSpotlightCardProps) {
  const letter = church.revelationLetter;
  const media = getChurchMedia(church.id);
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    setPhotoFailed(false);
  }, [media?.src]);

  if (!letter) return null;

  const showPhoto = Boolean(media && !photoFailed);
  const isUnrebuked = letter.critique.toLowerCase().startsWith('none');

  return (
    <article
      className={`flex w-[285px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border bg-[#FCF9F2] transition-all sm:w-[304px] ${
        isSelected
          ? 'border-[#B8860B] ring-2 ring-[#B8860B]/40 shadow-md'
          : 'border-[#E2CFA2] hover:border-[#C59B38] hover:shadow-[0_10px_24px_-14px_rgba(138,100,6,0.28)]'
      }`}
    >
      {/* Compact Archival Site Banner Photograph */}
      {showPhoto && media && (
        <ChurchSitePhoto
          media={media}
          title={church.name}
          variant="spotlight"
          onInspect={() =>
            onInspectPhoto(
              church,
              media,
              `Seven Churches Circuit #${index + 1} · ${letter.scriptureRef.label} · ${church.modernName}`,
            )
          }
          onError={() => setPhotoFailed(true)}
        />
      )}

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#B8860B] font-mono text-[11px] font-semibold text-[#FCF9F2]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <button
                type="button"
                onClick={() => onSelectChurch(church.id)}
                className="text-left font-display text-xl font-semibold leading-none text-[#1F1C18] transition-colors hover:text-[#8A6406] cursor-pointer"
              >
                {church.name}
              </button>
              <p className="mt-0.5 text-[11px] text-[#7A6F60]">{church.modernName}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onReadScripture(toScriptureTarget(letter.scriptureRef))}
            title={letter.scriptureRef.note}
            className="shrink-0 rounded-md border border-[#DFC78F] bg-[#FAF2DD] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#7A5704] transition-colors hover:bg-[#F2E3BC] cursor-pointer"
          >
            {letter.scriptureRef.label}
          </button>
        </div>

        {/* Christ Title */}
        <blockquote className="mt-3 rounded-lg border-l-2 border-[#B8860B] bg-[#F7F1E2]/80 px-2.5 py-2 font-serif text-[12.5px] italic leading-snug text-[#463D31] line-clamp-2">
          “{letter.christTitle}”
        </blockquote>

        {/* Commendation & Critique Preview */}
        <div className="mt-3 space-y-2 text-[12px] leading-snug">
          <div className="flex items-start gap-1.5">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
            <p className="text-[#3C352C] line-clamp-2">
              <span className="font-semibold text-[#0F766E]">Praise: </span>
              {letter.commendation}
            </p>
          </div>

          <div className="flex items-start gap-1.5">
            {isUnrebuked ? (
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B8860B]" />
            ) : (
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8C2F39]" />
            )}
            <p className="text-[#4B4237] line-clamp-2">
              <span
                className={`font-semibold ${
                  isUnrebuked ? 'text-[#8A6406]' : 'text-[#8C2F39]'
                }`}
              >
                {isUnrebuked ? 'No Rebuke: ' : 'Warning: '}
              </span>
              {isUnrebuked
                ? letter.critique.replace(/^None—/i, '')
                : letter.critique}
            </p>
          </div>
        </div>

        {/* Quick Card Actions */}
        <div className="mt-auto flex items-center gap-1.5 border-t border-[#EDE3CC] pt-3">
          <button
            type="button"
            onClick={() => onSelectChurch(church.id)}
            className="flex-1 rounded-lg bg-[#1F1C18] px-2.5 py-1.5 text-[11.5px] font-medium text-[#FAF6ED] transition-colors hover:bg-[#3A332B] cursor-pointer"
          >
            Inspect
          </button>
          <button
            type="button"
            onClick={() => onViewOnMap(church)}
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#DDD1BC] bg-[#F8F4EA] px-2.5 py-1.5 text-[11.5px] font-medium text-[#463E33] transition-colors hover:bg-[#EFE7D6] cursor-pointer"
          >
            <MapPin className="h-3 w-3 text-[#8C2F39]" />
            <span>Map</span>
          </button>
          <button
            type="button"
            onClick={() => onReadScripture(toScriptureTarget(letter.scriptureRef))}
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#DEC792] bg-[#FAF2DD] px-2.5 py-1.5 text-[11.5px] font-medium text-[#7A5704] transition-colors hover:bg-[#F3E5BE] cursor-pointer"
          >
            <BookOpen className="h-3 w-3" />
            <span>Read</span>
          </button>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
   MAIN DIRECTORY CHURCH CARD
   ============================================================================ */

interface ChurchDirectoryCardProps {
  church: Church;
  isSelected: boolean;
  isArchExpanded: boolean;
  isRefsExpanded: boolean;
  onToggleArchExpand: () => void;
  onToggleRefExpand: () => void;
  onSelectChurch: (churchId: string) => void;
  onViewOnMap: (church: Church) => void;
  onReadScripture: (ref: { bookId: string; chapter: number; verse?: number }) => void;
  onSelectDiscovery: (discoveryId: string) => void;
  onInspectPhoto: (church: Church, media: MediaAsset) => void;
}

function ChurchDirectoryCard({
  church,
  isSelected,
  isArchExpanded,
  isRefsExpanded,
  onToggleArchExpand,
  onToggleRefExpand,
  onSelectChurch,
  onViewOnMap,
  onReadScripture,
  onSelectDiscovery,
  onInspectPhoto,
}: ChurchDirectoryCardProps) {
  const groupStyle = GROUP_STYLES[church.group];
  const confidence = CONFIDENCE_META[church.confidence];
  const media = getChurchMedia(church.id);
  const enrichment = getChurchEnrichment(church.id);

  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    setPhotoFailed(false);
  }, [media?.src]);

  const showPhoto = Boolean(media && !photoFailed);

  const topKeyFacts = (enrichment?.keyFacts ?? []).slice(0, 3);

  const externalSources = enrichment?.externalSources ?? [];
  const topSources = externalSources.slice(0, 2);
  const extraSources = externalSources.length - topSources.length;

  const linkedDiscoveries = church.discoveryIds
    .map((id) => DISCOVERY_BY_ID[id])
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const visibleRefs = isRefsExpanded
    ? church.scriptureRefs
    : church.scriptureRefs.slice(0, 4);
  const hiddenRefCount = church.scriptureRefs.length - visibleRefs.length;

  const primaryScriptureRef =
    church.revelationLetter?.scriptureRef ?? church.scriptureRefs[0];

  const hasEpistles =
    (church.epistlesTo?.length ?? 0) > 0 || (church.epistlesFrom?.length ?? 0) > 0;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#FCF9F2] transition-all duration-200 ${
        isSelected
          ? 'border-[#B8860B] ring-2 ring-[#B8860B]/45 shadow-[0_14px_32px_-16px_rgba(184,134,11,0.35)]'
          : 'border-[#E4DCCB] hover:border-[#CFC1A7] hover:shadow-[0_14px_30px_-18px_rgba(31,28,24,0.20)]'
      }`}
    >
      {/* Group Accent Top Hairline */}
      <div className="h-[3px] w-full" style={{ backgroundColor: groupStyle.accent }} />

      {/* Verified Local Site Photograph Banner */}
      {showPhoto && media && (
        <ChurchSitePhoto
          media={media}
          title={church.name}
          variant="directory"
          province={church.province}
          foundedDate={church.foundedDate}
          onInspect={() => onInspectPhoto(church, media)}
          onError={() => setPhotoFailed(true)}
        />
      )}

      <div className="flex flex-1 flex-col p-5">
        {/* Header Row: Group Badge, Founded Date (when photo hidden), Confidence Dot */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: groupStyle.softBg,
                borderColor: groupStyle.softBorder,
                color: groupStyle.text,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: groupStyle.accent }}
              />
              {groupStyle.shortBadge}
            </span>
            {!showPhoto && (
              <span className="rounded-full border border-[#E6DEC9] bg-[#F5EFE3] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#5E5448]">
                {church.foundedDate}
              </span>
            )}
          </div>

          <span
            title={confidence.description}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6B6256]"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: confidence.dotColor }}
            />
            <span>{confidence.label}</span>
          </span>
        </div>

        {/* Church Title & Ancient / Modern Place */}
        <div className="mt-3">
          <button
            type="button"
            onClick={() => onSelectChurch(church.id)}
            className="text-left font-display text-[26px] font-semibold leading-tight text-[#1F1C18] transition-colors group-hover:text-[#8C2F39] cursor-pointer"
          >
            {church.name}
          </button>

          <div className="mt-1 space-y-0.5 text-xs text-[#6B6256]">
            {church.ancientName !== church.name && (
              <p className="font-serif italic text-[#5B5247]">{church.ancientName}</p>
            )}
            <p className="flex items-start gap-1.5">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A8D7B]" />
              <span>
                <span className="font-medium text-[#463F36]">{church.modernName}</span>
                <span className="text-[#8A7F70]">
                  {' '}
                  · {church.province}, {church.country}
                </span>
              </span>
            </p>
          </div>
        </div>

        {/* Compact Museum-Placard Key Facts Strip */}
        <CardKeyFactsStrip
          facts={topKeyFacts}
          ariaLabel="Key historical facts"
          className="mt-3"
        />

        {/* Concise Summary */}
        <p className="mt-3 text-[13.5px] leading-relaxed text-[#38322B] line-clamp-3">
          {church.summary}
        </p>

        {/* Highlighted Significance Preview */}
        <div
          className="mt-3 rounded-r-lg border-l-2 bg-[#F5EFE3]/85 px-3 py-2"
          style={{ borderLeftColor: groupStyle.accent }}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7D7162]">
            Historical Significance
          </p>
          <p className="mt-0.5 font-serif text-[13px] leading-relaxed text-[#484036] line-clamp-2">
            {church.significance}
          </p>
        </div>

        {/* Key Figures */}
        {church.keyFigures.length > 0 && (
          <div className="mt-3 flex items-start gap-1.5 text-[11.5px] text-[#6B6256]">
            <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A8D7B]" />
            <span className="line-clamp-1">
              {church.keyFigures.slice(0, 4).join(' · ')}
              {church.keyFigures.length > 4 && ` · +${church.keyFigures.length - 4}`}
            </span>
          </div>
        )}

        {/* Epistles Written To / From Chips */}
        {hasEpistles && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {church.epistlesTo?.map((epistle) => (
              <span
                key={`to-${epistle}`}
                className="inline-flex items-center gap-1 rounded-md border border-[#8C2F39]/22 bg-[#8C2F39]/[0.07] px-2 py-0.5 text-[11px] font-medium text-[#7D2630]"
              >
                <ScrollText className="h-3 w-3 opacity-80" />
                <span>To: {epistle}</span>
              </span>
            ))}
            {church.epistlesFrom?.map((epistle) => (
              <span
                key={`from-${epistle}`}
                className="inline-flex items-center gap-1 rounded-md border border-[#4338CA]/22 bg-[#4338CA]/[0.07] px-2 py-0.5 text-[11px] font-medium text-[#372FA8]"
              >
                <ScrollText className="h-3 w-3 opacity-80" />
                <span>From: {epistle}</span>
              </span>
            ))}
          </div>
        )}

        {/* Linked Archaeological Discoveries (Expandable / Clickable Pill) */}
        {linkedDiscoveries.length > 0 && (
          <div className="mt-3">
            <button
              type="button"
              onClick={onToggleArchExpand}
              aria-expanded={isArchExpanded}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F766E]/28 bg-[#0F766E]/[0.08] px-2.5 py-1 text-[11.5px] font-semibold text-[#0E645D] transition-colors hover:bg-[#0F766E]/[0.14] cursor-pointer"
            >
              <Landmark className="h-3.5 w-3.5" />
              <span>
                {linkedDiscoveries.length}{' '}
                {linkedDiscoveries.length === 1
                  ? 'Archaeological Discovery'
                  : 'Archaeological Discoveries'}
              </span>
              {isArchExpanded ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>

            {isArchExpanded && (
              <div className="mt-2 space-y-1.5 rounded-xl border border-[#DCE6E2] bg-[#F4F8F6] p-2.5">
                {linkedDiscoveries.map((discovery) => {
                  const catMeta = DISCOVERY_CATEGORY_META[discovery.category];
                  return (
                    <button
                      key={discovery.id}
                      type="button"
                      onClick={() => onSelectDiscovery(discovery.id)}
                      className="flex w-full items-start justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-[#E7F1EE] cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#1E3B38]">
                          {discovery.title}
                        </p>
                        <p className="text-[11px] text-[#4E6E6A]">
                          {catMeta.shortLabel} · {discovery.dateCreated}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Primary Scripture Reference Pills */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          {visibleRefs.map((ref) => (
            <button
              key={`${ref.bookId}-${ref.chapter}-${ref.verseStart ?? 0}-${ref.label}`}
              type="button"
              title={ref.note ?? `Read ${ref.label}`}
              onClick={() => onReadScripture(toScriptureTarget(ref))}
              className="inline-flex items-center gap-1 rounded-md border border-[#E2D8C5] bg-[#F4EEE1] px-2 py-0.5 font-mono text-[11px] font-medium text-[#3F372E] transition-colors hover:border-[#C5B392] hover:bg-[#EAE0CE] hover:text-[#1F1C18] cursor-pointer"
            >
              <BookOpen className="h-3 w-3 text-[#8C2F39]" />
              <span>{ref.label}</span>
            </button>
          ))}
          {hiddenRefCount > 0 && (
            <button
              type="button"
              onClick={onToggleRefExpand}
              className="rounded-md border border-dashed border-[#D6C9B2] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#7A6F60] transition-colors hover:bg-[#F1EAD9] hover:text-[#1F1C18] cursor-pointer"
            >
              +{hiddenRefCount} more
            </button>
          )}
          {isRefsExpanded && church.scriptureRefs.length > 4 && (
            <button
              type="button"
              onClick={onToggleRefExpand}
              className="rounded-md px-1.5 py-0.5 text-[10.5px] font-medium text-[#7A6F60] hover:text-[#1F1C18] cursor-pointer"
            >
              Less
            </button>
          )}
        </div>

        {/* Anchored Footer: Further Reading / Sources + Primary Actions */}
        <div className="mt-auto space-y-3 pt-4">
          {topSources.length > 0 && (
            <div className="border-t border-[#EFE8DA] pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-0.5 text-[9.5px] font-semibold uppercase tracking-[0.13em] text-[#8A7F70]">
                  Sources
                </span>
                {topSources.map((source, idx) => (
                  <ExternalSourcePill key={`${source.url}-${idx}`} citation={source} />
                ))}
                {extraSources > 0 && (
                  <button
                    type="button"
                    onClick={() => onSelectChurch(church.id)}
                    className="inline-flex items-center rounded-md border border-dashed border-[#D6C9B2] bg-[#FAF6EC] px-2 py-0.5 text-[10.5px] font-medium text-[#6B6256] transition-colors hover:border-[#B8860B]/60 hover:bg-[#F3EBD8] hover:text-[#1F1C18] cursor-pointer"
                  >
                    +{extraSources} more
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5 border-t border-[#ECE4D5] pt-3.5">
            <button
              type="button"
              onClick={() => onSelectChurch(church.id)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#1F1C18] px-3 py-2 text-[11.5px] font-semibold text-[#FAF6ED] transition-colors hover:bg-[#38322A] cursor-pointer"
            >
              <span>Inspect Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onViewOnMap(church)}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#DDD2BE] bg-[#F7F3E9] px-2.5 py-2 text-[11.5px] font-medium text-[#3F372E] transition-colors hover:border-[#C5B599] hover:bg-[#EFE7D7] cursor-pointer"
            >
              <MapPin className="h-3.5 w-3.5 text-[#8C2F39]" />
              <span>Locate on Map</span>
            </button>

            {primaryScriptureRef && (
              <button
                type="button"
                onClick={() =>
                  onReadScripture(toScriptureTarget(primaryScriptureRef))
                }
                title={`Open ${primaryScriptureRef.label} in Bible Reader`}
                className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#DDD2BE] bg-[#FCF9F2] px-2.5 py-2 text-[11.5px] font-medium text-[#52483C] transition-colors hover:border-[#C5B599] hover:bg-[#F3ECE0] hover:text-[#1F1C18] cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#B8860B]" />
                <span>Read Scripture</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ChurchesView;
