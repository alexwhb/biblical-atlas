import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  BookOpen,
  Building2,
  Calendar,
  Camera,
  Church as ChurchIcon,
  Clock,
  Compass,
  ExternalLink,
  FileText,
  Gem,
  Landmark,
  LayoutGrid,
  MapPin,
  Maximize2,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ARCHAEOLOGICAL_DISCOVERIES,
  DISCOVERY_CATEGORY_META,
  HISTORICAL_ERA_META,
} from '../data/archaeology';
import { CHURCH_BY_ID } from '../data/churches';
import { getDiscoveryMedia } from '../data/mediaCatalog';
import { getDiscoveryEnrichment } from '../data/discoveryEnrichment';
import { ImageLightbox } from './ImageLightbox';
import type {
  ArchaeologicalDiscovery,
  CitationSourceType,
  DiscoveryCategory,
  ExternalCitation,
  HistoricalEra,
  KeyFact,
  MediaAsset,
  ScriptureRef,
} from '../types/atlas';

export interface ArchaeologyViewProps {
  onSelectDiscovery: (discoveryId: string) => void;
  onViewOnMap: (discovery: ArchaeologicalDiscovery) => void;
  onReadScripture: (ref: { bookId: string; chapter: number; verse?: number }) => void;
  onSelectChurch: (churchId: string) => void;
  selectedDiscoveryId?: string | null;
}

type ViewMode = 'grid' | 'timeline';
type EraFilter = HistoricalEra | 'all';
type CategoryFilter = DiscoveryCategory | 'all';
type ConfidenceFilter = 'all' | 'confirmed' | 'debated-traditional';
type GridSortMode = 'chronological' | 'reverse-chronological' | 'alphabetical';

const ERA_ORDER: HistoricalEra[] = [
  'old-testament',
  'second-temple-gospels',
  'apostolic-churches',
  'early-christian',
];

const CATEGORY_ORDER: DiscoveryCategory[] = [
  'excavation',
  'inscription',
  'manuscript',
  'artifact',
];

const ERA_STYLES: Record<
  HistoricalEra,
  {
    roman: string;
    pillLabel: string;
    shortBadge: string;
    accent: string;
    softBg: string;
    softBorder: string;
    text: string;
  }
> = {
  'old-testament': {
    roman: 'ERA I',
    pillLabel: 'Old Testament',
    shortBadge: 'Old Testament',
    accent: '#92400E',
    softBg: 'rgba(146, 64, 14, 0.09)',
    softBorder: 'rgba(146, 64, 14, 0.28)',
    text: '#7D360C',
  },
  'second-temple-gospels': {
    roman: 'ERA II',
    pillLabel: 'Second Temple & Gospels',
    shortBadge: 'Gospels Era',
    accent: '#0F766E',
    softBg: 'rgba(15, 118, 110, 0.09)',
    softBorder: 'rgba(15, 118, 110, 0.28)',
    text: '#0E645D',
  },
  'apostolic-churches': {
    roman: 'ERA III',
    pillLabel: 'Apostolic Churches',
    shortBadge: 'Apostolic Era',
    accent: '#8C2F39',
    softBg: 'rgba(140, 47, 57, 0.09)',
    softBorder: 'rgba(140, 47, 57, 0.28)',
    text: '#7B2630',
  },
  'early-christian': {
    roman: 'ERA IV',
    pillLabel: 'Early Christian',
    shortBadge: 'Early Church',
    accent: '#4338CA',
    softBg: 'rgba(67, 56, 202, 0.09)',
    softBorder: 'rgba(67, 56, 202, 0.26)',
    text: '#3930AE',
  },
};

const CATEGORY_STYLES: Record<
  DiscoveryCategory,
  {
    pillLabel: string;
    shortBadge: string;
    accent: string;
    softBg: string;
    softBorder: string;
    text: string;
  }
> = {
  excavation: {
    pillLabel: 'Excavations',
    shortBadge: 'Excavation',
    accent: '#0F766E',
    softBg: 'rgba(15, 118, 110, 0.09)',
    softBorder: 'rgba(15, 118, 110, 0.28)',
    text: '#0E645D',
  },
  inscription: {
    pillLabel: 'Inscriptions',
    shortBadge: 'Inscription',
    accent: '#4338CA',
    softBg: 'rgba(67, 56, 202, 0.09)',
    softBorder: 'rgba(67, 56, 202, 0.26)',
    text: '#3930AE',
  },
  manuscript: {
    pillLabel: 'Manuscripts',
    shortBadge: 'Manuscript',
    accent: '#8C2F39',
    softBg: 'rgba(140, 47, 57, 0.09)',
    softBorder: 'rgba(140, 47, 57, 0.28)',
    text: '#7B2630',
  },
  artifact: {
    pillLabel: 'Artifacts',
    shortBadge: 'Artifact',
    accent: '#92400E',
    softBg: 'rgba(146, 64, 14, 0.09)',
    softBorder: 'rgba(146, 64, 14, 0.28)',
    text: '#7D360C',
  },
};

const CONFIDENCE_META: Record<
  ArchaeologicalDiscovery['confidence'],
  { label: string; dotColor: string; description: string }
> = {
  confirmed: {
    label: 'Confirmed',
    dotColor: '#0F766E',
    description:
      'Archaeological dating, provenance, and primary historical identification are firmly confirmed.',
  },
  'strong-consensus': {
    label: 'Strong Consensus',
    dotColor: '#B8860B',
    description:
      'Supported by broad archaeological and historical consensus with minor scholarly nuances.',
  },
  debated: {
    label: 'Debated',
    dotColor: '#92400E',
    description:
      'Authentic archaeological find whose exact biblical correlation or dating remains actively debated.',
  },
  traditional: {
    label: 'Traditional',
    dotColor: '#8A7F70',
    description:
      'Ancient venerated site rooted in early Christian tradition rather than direct 1st-century epigraphy.',
  },
};

function CategoryIcon({
  category,
  className = 'h-3.5 w-3.5',
}: {
  category: DiscoveryCategory;
  className?: string;
}) {
  switch (category) {
    case 'excavation':
      return <Landmark className={className} />;
    case 'inscription':
      return <FileText className={className} />;
    case 'manuscript':
      return <BookMarked className={className} />;
    case 'artifact':
      return <Gem className={className} />;
  }
}

function formatTimelineYear(yearSort: number): string {
  if (yearSort < 0) return `${Math.abs(yearSort)} BC`;
  return `${yearSort} AD`;
}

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
  if (/israel museum/i.test(raw)) return 'Israel Museum';
  if (/british museum/i.test(raw)) return 'British Museum';
  if (/louvre/i.test(raw)) return 'Louvre';
  if (/pergamon/i.test(raw)) return 'Pergamon Museum';
  if (/biblical archaeology society/i.test(raw)) return 'BAS Library';
  if (/livius\.org/i.test(raw)) return 'Livius.org';
  if (/metropolitan museum/i.test(raw)) return 'The Met';
  if (/yale university art gallery/i.test(raw)) return 'Yale Art Gallery';
  if (/vatican/i.test(raw)) return 'Vatican Library';
  if (/codex sinaiticus/i.test(raw)) return 'Codex Sinaiticus';
  if (/dead sea scrolls/i.test(raw)) return 'Dead Sea Scrolls';
  if (/ascsa|american school of classical studies/i.test(raw)) return 'ASCSA';
  if (/ignatius of antioch/i.test(raw)) return 'Ignatius';
  if (/eusebius/i.test(raw)) return 'Eusebius';
  if (/josephus/i.test(raw)) return 'Josephus';
  if (/openbible/i.test(raw)) return 'OpenBible.info';
  if (/perseus/i.test(raw)) return 'Perseus';
  if (/pleiades/i.test(raw)) return 'Pleiades';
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
  className = 'mt-2.5',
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
      className={`inline-flex max-w-[170px] items-center gap-1.5 rounded-md border bg-[#F8F5EE] px-2 py-0.5 text-[10.5px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B]/60 ${style.border} ${style.hoverBg} ${style.text}`}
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

function DiscoveryHeroPhoto({
  media,
  title,
  dateCreated,
  variant,
  onInspect,
  onError,
}: {
  media: MediaAsset;
  title: string;
  dateCreated: string;
  variant: 'grid' | 'timeline';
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

  if (variant === 'timeline') {
    return (
      <button
        type="button"
        onClick={onInspect}
        title={creditTooltip}
        aria-label={`Zoom archival photograph of ${title}`}
        className="group/photo relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl border border-[#DFD5C3] bg-[#EAE2D3] text-left shadow-[0_4px_14px_-6px_rgba(31,28,24,0.22)] cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B] sm:w-[228px] xl:w-[248px]"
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
          className={`h-full w-full object-cover transition-all duration-500 ease-out group-hover/photo:scale-[1.05] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14110E]/70 via-[#14110E]/10 to-[#14110E]/20 transition-opacity duration-300 group-hover/photo:from-[#14110E]/78"
        />
        <span className="pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1 rounded-full border border-[#FCF9F2]/30 bg-[#14110E]/68 px-2 py-0.5 text-[10px] font-medium text-[#FCF9F2] shadow-xs backdrop-blur-sm transition-all duration-200 opacity-85 group-hover/photo:opacity-100 group-hover/photo:border-[#D4A537]/75 group-hover/photo:bg-[#14110E]/88">
          <Maximize2 className="h-2.5 w-2.5 text-[#EBD08A]" />
          <span>Zoom</span>
        </span>
        {media.credit && (
          <span
            title={`${media.credit}${media.license ? ` · ${media.license}` : ''}`}
            className="pointer-events-none absolute right-2 bottom-2 left-2 flex items-center gap-1 text-[10px] text-[#EDE5D6]/90 opacity-0 transition-opacity duration-200 group-hover/photo:opacity-100"
          >
            <Camera className="h-2.5 w-2.5 shrink-0 text-[#EBD08A]" />
            <span className="truncate">{media.credit}</span>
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
      aria-label={`Zoom archival photograph of ${title}`}
      className="group/photo relative block h-48 w-full overflow-hidden border-b border-[#E6DEC9] bg-[#EAE2D3] text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8860B]"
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14110E]/76 via-[#14110E]/16 to-[#14110E]/26 transition-opacity duration-300 group-hover/photo:from-[#14110E]/82"
      />

      {/* Top-Right Hover Zoom Cue */}
      <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-[#FCF9F2]/30 bg-[#14110E]/68 px-2.5 py-1 text-[10.5px] font-medium text-[#FCF9F2] shadow-sm backdrop-blur-sm transition-all duration-200 opacity-85 group-hover/photo:opacity-100 group-hover/photo:border-[#D4A537]/75 group-hover/photo:bg-[#14110E]/90">
        <Maximize2 className="h-3 w-3 text-[#EBD08A]" />
        <span>Zoom</span>
      </span>

      {/* Bottom-Left Archaeological Date Overlay */}
      <div className="pointer-events-none absolute right-11 bottom-2.5 left-2.5 flex items-center">
        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#FCF9F2]/22 bg-[#14110E]/72 px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#FAF6ED] shadow-sm backdrop-blur-sm">
          <Calendar className="h-3 w-3 shrink-0 text-[#EBD08A]" />
          <span className="truncate">{dateCreated}</span>
        </span>
      </div>

      {/* Bottom-Right Credit Cue */}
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

export function ArchaeologyView({
  onSelectDiscovery,
  onViewOnMap,
  onReadScripture,
  onSelectChurch,
  selectedDiscoveryId,
}: ArchaeologyViewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeEra, setActiveEra] = useState<EraFilter>('all');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [confidenceFilter, setConfidenceFilter] = useState<ConfidenceFilter>('all');
  const [gridSort, setGridSort] = useState<GridSortMode>('chronological');
  const [lightboxState, setLightboxState] = useState<LightboxState | null>(null);

  const handleInspectPhoto = (
    discovery: ArchaeologicalDiscovery,
    media: MediaAsset,
  ) => {
    const catStyle = CATEGORY_STYLES[discovery.category];
    setLightboxState({
      media,
      title: discovery.title,
      subtitle: `${catStyle.shortBadge} · ${discovery.dateCreated} · ${discovery.siteName}`,
    });
  };

  const stats = useMemo(() => {
    const byCategory: Record<DiscoveryCategory, number> = {
      excavation: 0,
      inscription: 0,
      manuscript: 0,
      artifact: 0,
    };
    const byEra: Record<HistoricalEra, number> = {
      'old-testament': 0,
      'second-temple-gospels': 0,
      'apostolic-churches': 0,
      'early-christian': 0,
    };
    let confirmedCount = 0;
    let debatedTraditionalCount = 0;

    for (const d of ARCHAEOLOGICAL_DISCOVERIES) {
      byCategory[d.category] += 1;
      byEra[d.era] += 1;
      if (d.confidence === 'confirmed') confirmedCount += 1;
      if (d.confidence === 'debated' || d.confidence === 'traditional') {
        debatedTraditionalCount += 1;
      }
    }

    return {
      total: ARCHAEOLOGICAL_DISCOVERIES.length,
      eraCount: ERA_ORDER.length,
      byCategory,
      byEra,
      confirmedCount,
      debatedTraditionalCount,
    };
  }, []);

  const filteredDiscoveries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return ARCHAEOLOGICAL_DISCOVERIES.filter((d) => {
      if (activeEra !== 'all' && d.era !== activeEra) return false;
      if (activeCategory !== 'all' && d.category !== activeCategory) return false;
      if (confidenceFilter === 'confirmed' && d.confidence !== 'confirmed') {
        return false;
      }
      if (
        confidenceFilter === 'debated-traditional' &&
        d.confidence !== 'debated' &&
        d.confidence !== 'traditional'
      ) {
        return false;
      }
      if (q) {
        const linkedChurchNames = d.churchIds
          .map((id) => CHURCH_BY_ID[id]?.name ?? '')
          .filter(Boolean);
        const haystack = [
          d.title,
          d.siteName,
          d.modernLocation,
          d.country,
          d.dateCreated,
          d.discoveryYear,
          d.discoverer,
          d.currentLocation,
          d.summary,
          d.biblicalSignificance,
          d.scholarlyNote ?? '',
          ...d.keyFindings,
          ...d.geoAliases,
          ...linkedChurchNames,
          ...d.scriptureRefs.map((r) => r.label),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, activeEra, activeCategory, confidenceFilter]);

  const gridDiscoveries = useMemo(() => {
    return [...filteredDiscoveries].sort((a, b) => {
      switch (gridSort) {
        case 'chronological':
          return a.yearSort - b.yearSort || a.title.localeCompare(b.title);
        case 'reverse-chronological':
          return b.yearSort - a.yearSort || a.title.localeCompare(b.title);
        case 'alphabetical':
          return a.title.localeCompare(b.title);
      }
    });
  }, [filteredDiscoveries, gridSort]);

  const timelineGroups = useMemo(() => {
    return ERA_ORDER.map((era) => {
      const items = filteredDiscoveries
        .filter((d) => d.era === era)
        .sort((a, b) => a.yearSort - b.yearSort || a.title.localeCompare(b.title));
      return {
        era,
        meta: HISTORICAL_ERA_META[era],
        style: ERA_STYLES[era],
        items,
      };
    }).filter((group) => group.items.length > 0);
  }, [filteredDiscoveries]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    activeEra !== 'all' ||
    activeCategory !== 'all' ||
    confidenceFilter !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setActiveEra('all');
    setActiveCategory('all');
    setConfidenceFilter('all');
  };

  const toggleCategoryFromStat = (cat: DiscoveryCategory) => {
    setActiveCategory((prev) => (prev === cat ? 'all' : cat));
  };

  const scrollToEraSection = (era: HistoricalEra) => {
    const el = document.getElementById(`arch-era-${era}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
                'linear-gradient(90deg, #92400E 0%, #0F766E 36%, #8C2F39 70%, #4338CA 100%)',
            }}
          />
          <div className="px-6 py-6 sm:px-8 sm:py-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-2.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E645D]">
                  <Sparkles className="h-3.5 w-3.5 text-[#0F766E]" />
                  <span>Biblical Archaeology &amp; Epigraphic Archive · c. 2100 BC – AD 550</span>
                </div>
                <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1F1C18] sm:text-4xl">
                  Archaeological Discoveries &amp; Timeline
                </h1>
                <p className="font-serif text-[15px] leading-relaxed text-[#5C5348] sm:text-base">
                  Primary excavations, monumental inscriptions, ancient manuscripts, and material
                  artifacts illuminating Scripture—from the Ziggurat of Ur and Dead Sea Scrolls to
                  Corinth’s Gallio Inscription, Dura-Europos, and Codex Sinaiticus.
                </p>
              </div>

              {/* Prominent View Switcher */}
              <div
                role="group"
                aria-label="Archaeology view mode"
                className="inline-flex shrink-0 self-start rounded-xl border border-[#DDD2BE] bg-[#F3EDE0] p-1 lg:self-end"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#1F1C18] text-[#FAF6ED] shadow-xs'
                      : 'text-[#5C5348] hover:text-[#1F1C18]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Catalog Grid</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'timeline'}
                  onClick={() => setViewMode('timeline')}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'timeline'
                      ? 'bg-[#1F1C18] text-[#FAF6ED] shadow-xs'
                      : 'text-[#5C5348] hover:text-[#1F1C18]'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  <span>Chronological Timeline</span>
                </button>
              </div>
            </div>

            {/* Live Stats Breakdown Ledger */}
            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#EAE2D3] pt-5 sm:grid-cols-3 lg:grid-cols-5">
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                  activeCategory === 'all'
                    ? 'border-[#C9B99B] bg-[#F5EFE2]'
                    : 'border-[#EAE2D3] bg-[#F8F4EA]/75 hover:border-[#D4C7AF]'
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-2xl font-semibold text-[#1F1C18]">
                    {stats.total}
                  </span>
                  <span className="text-[11px] font-medium text-[#6B6256]">
                    {stats.eraCount} Eras
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#6B6256]">
                  Total Discoveries
                </p>
              </button>

              {CATEGORY_ORDER.map((category) => {
                const style = CATEGORY_STYLES[category];
                const isSelected = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => toggleCategoryFromStat(category)}
                    style={
                      isSelected
                        ? {
                            borderColor: style.accent,
                            backgroundColor: style.softBg,
                          }
                        : undefined
                    }
                    className={`rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'shadow-xs'
                        : 'border-[#EAE2D3] bg-[#F8F4EA]/75 hover:border-[#D4C7AF]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="font-mono text-2xl font-semibold"
                        style={{ color: style.accent }}
                      >
                        {stats.byCategory[category]}
                      </span>
                      <span style={{ color: style.accent }}>
                        <CategoryIcon category={category} className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-[#5E554A]">
                      {style.pillLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* ================================================================
            FILTER & SEARCH BAR
           ================================================================ */}
        <section
          aria-label="Filter and search archaeological discoveries"
          className="rounded-2xl border border-[#E4DCCB] bg-[#FCF9F2] p-4 shadow-[0_6px_22px_-16px_rgba(31,28,24,0.14)] sm:p-5"
        >
          {/* Row 1: Search + Confidence Toggle + Grid Sort */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A7F70]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, site, country, discoverer, museum, significance, or findings…"
                aria-label="Search archaeological discoveries"
                className="w-full rounded-xl border border-[#DDD3C0] bg-[#F8F5EE] py-2.5 pr-9 pl-10 text-sm text-[#1F1C18] placeholder:text-[#8E8374] focus:border-[#0F766E] focus:bg-[#FCF9F2] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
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
              {/* Confidence Filter Toggle */}
              <div
                role="group"
                aria-label="Confidence filter"
                className="inline-flex items-center rounded-xl border border-[#DDD3C0] bg-[#F4EFE4] p-0.5"
              >
                {(
                  [
                    { id: 'all', label: 'All', count: stats.total },
                    {
                      id: 'confirmed',
                      label: 'Confirmed Only',
                      count: stats.confirmedCount,
                    },
                    {
                      id: 'debated-traditional',
                      label: 'Debated / Traditional',
                      count: stats.debatedTraditionalCount,
                    },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={confidenceFilter === option.id}
                    onClick={() => setConfidenceFilter(option.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium transition-colors cursor-pointer ${
                      confidenceFilter === option.id
                        ? 'bg-[#FCF9F2] text-[#1F1C18] shadow-xs'
                        : 'text-[#6B6256] hover:text-[#1F1C18]'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="font-mono text-[10px] text-[#8A7F70]">
                      {option.count}
                    </span>
                  </button>
                ))}
              </div>

              {viewMode === 'grid' && (
                <div
                  role="group"
                  aria-label="Sort catalog"
                  className="inline-flex items-center rounded-xl border border-[#DDD3C0] bg-[#F4EFE4] p-0.5"
                >
                  {(
                    [
                      { id: 'chronological', label: 'Oldest → Newest' },
                      { id: 'reverse-chronological', label: 'Newest → Oldest' },
                      { id: 'alphabetical', label: 'A–Z' },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={gridSort === option.id}
                      onClick={() => setGridSort(option.id)}
                      className={`rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium transition-colors cursor-pointer ${
                        gridSort === option.id
                          ? 'bg-[#FCF9F2] text-[#1F1C18] shadow-xs'
                          : 'text-[#6B6256] hover:text-[#1F1C18]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Row 2: Era Filter Pills */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#EFE8DA] pt-3.5">
            <span className="mr-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8A7F70]">
              Era
            </span>
            <button
              type="button"
              aria-pressed={activeEra === 'all'}
              onClick={() => setActiveEra('all')}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                activeEra === 'all'
                  ? 'border-[#1F1C18] bg-[#1F1C18] text-[#FAF6ED] shadow-xs'
                  : 'border-[#DFD5C3] bg-[#F8F5EE] text-[#4E463C] hover:border-[#C8BBA3] hover:bg-[#F1EAE0]'
              }`}
            >
              <span>All Eras</span>
              <span
                className={`font-mono text-[10.5px] ${
                  activeEra === 'all' ? 'text-[#FAF6ED]/80' : 'text-[#8A7F70]'
                }`}
              >
                {stats.total}
              </span>
            </button>

            {ERA_ORDER.map((eraId) => {
              const style = ERA_STYLES[eraId];
              const isActive = activeEra === eraId;
              return (
                <button
                  key={eraId}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveEra(eraId)}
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
                    {stats.byEra[eraId]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Row 3: Category Filter Pills */}
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8A7F70]">
              Type
            </span>
            <button
              type="button"
              aria-pressed={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'border-[#1F1C18] bg-[#1F1C18] text-[#FAF6ED] shadow-xs'
                  : 'border-[#DFD5C3] bg-[#F8F5EE] text-[#4E463C] hover:border-[#C8BBA3] hover:bg-[#F1EAE0]'
              }`}
            >
              <span>All Types</span>
            </button>

            {CATEGORY_ORDER.map((categoryId) => {
              const style = CATEGORY_STYLES[categoryId];
              const isActive = activeCategory === categoryId;
              return (
                <button
                  key={categoryId}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(categoryId)}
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
                  <CategoryIcon category={categoryId} className="h-3.5 w-3.5" />
                  <span>{style.pillLabel}</span>
                  <span
                    className={`font-mono text-[10.5px] ${
                      isActive ? 'text-[#FCF9F2]/85' : 'text-[#8A7F70]'
                    }`}
                  >
                    {stats.byCategory[categoryId]}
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
                  {filteredDiscoveries.length}
                </span>{' '}
                of <span className="font-mono">{stats.total}</span> archaeological discoveries
                {activeEra !== 'all' && (
                  <span>
                    {' '}
                    · {HISTORICAL_ERA_META[activeEra].label} (
                    {HISTORICAL_ERA_META[activeEra].dateRange})
                  </span>
                )}
              </p>
              {activeEra !== 'all' && (
                <p className="font-serif text-[13px] italic text-[#6B6256]">
                  {HISTORICAL_ERA_META[activeEra].description}
                </p>
              )}
              {activeEra === 'all' && activeCategory !== 'all' && (
                <p className="font-serif text-[13px] italic text-[#6B6256]">
                  {DISCOVERY_CATEGORY_META[activeCategory].description}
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
            EMPTY STATE
           ================================================================ */}
        {filteredDiscoveries.length === 0 ? (
          <div className="rounded-2xl border border-[#E4DCCB] bg-[#FCF9F2] px-6 py-14 text-center">
            <Compass className="mx-auto h-9 w-9 text-[#B8A88D]" />
            <h3 className="mt-3 font-display text-2xl font-semibold text-[#1F1C18]">
              No matching discoveries found
            </h3>
            <p className="mx-auto mt-1.5 max-w-md font-serif text-sm text-[#6B6256]">
              Try broadening your search terms or clearing the era, category, or confidence
              filters to explore all {stats.total} documented archaeological finds.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#1F1C18] px-4 py-2 text-xs font-semibold text-[#FAF6ED] transition-colors hover:bg-[#3A332B] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Show All {stats.total} Discoveries</span>
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* ================================================================
             CATALOG GRID VIEW
             ================================================================ */
          <section
            aria-label="Archaeological Discoveries Catalog"
            className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {gridDiscoveries.map((discovery) => (
              <DiscoveryGridCard
                key={discovery.id}
                discovery={discovery}
                isSelected={selectedDiscoveryId === discovery.id}
                onSelectDiscovery={onSelectDiscovery}
                onViewOnMap={onViewOnMap}
                onReadScripture={onReadScripture}
                onSelectChurch={onSelectChurch}
                onInspectPhoto={handleInspectPhoto}
              />
            ))}
          </section>
        ) : (
          /* ================================================================
             CHRONOLOGICAL TIMELINE VIEW
             ================================================================ */
          <section aria-label="Chronological Archaeology Timeline" className="space-y-8">
            {/* Era Jump Navigation Ribbon */}
            {timelineGroups.length > 1 && (
              <nav
                aria-label="Jump to historical era"
                className="flex flex-wrap items-center gap-2 rounded-xl border border-[#E4DCCB] bg-[#FCF9F2] px-4 py-2.5"
              >
                <span className="mr-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8A7F70]">
                  Jump to Era
                </span>
                {timelineGroups.map((group) => (
                  <button
                    key={group.era}
                    type="button"
                    onClick={() => scrollToEraSection(group.era)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DEC9] bg-[#F7F3E9] px-2.5 py-1 text-xs font-medium text-[#463F36] transition-colors hover:border-[#C9B99B] hover:bg-[#EFE7D7] cursor-pointer"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: group.style.accent }}
                    />
                    <span>{group.style.pillLabel}</span>
                    <span className="font-mono text-[10.5px] text-[#8A7F70]">
                      ({group.items.length})
                    </span>
                  </button>
                ))}
              </nav>
            )}

            {timelineGroups.map((group) => (
              <div
                key={group.era}
                id={`arch-era-${group.era}`}
                className="scroll-mt-6 space-y-5"
              >
                {/* Archival Era Divider Header */}
                <div className="relative overflow-hidden rounded-2xl border border-[#E2D8C5] bg-[#FCF9F2] px-5 py-4 sm:px-6">
                  <div
                    className="absolute inset-y-0 left-0 w-1.5"
                    style={{ backgroundColor: group.style.accent }}
                  />
                  <div className="flex flex-col gap-2 pl-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                          style={{ color: group.style.accent }}
                        >
                          {group.style.roman}
                        </span>
                        <span className="text-[#CFC4B0]">·</span>
                        <span className="rounded-md border border-[#E5DBC8] bg-[#F5EFE3] px-2 py-0.5 font-mono text-[11px] font-medium text-[#574E43]">
                          {group.meta.dateRange}
                        </span>
                      </div>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-[#1F1C18] sm:text-[28px]">
                        {group.meta.label}
                      </h2>
                      <p className="mt-0.5 max-w-3xl font-serif text-[13.5px] text-[#645B4F]">
                        {group.meta.description}
                      </p>
                    </div>

                    <span
                      className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border px-3 py-1 font-mono text-xs font-semibold sm:self-center"
                      style={{
                        backgroundColor: group.style.softBg,
                        borderColor: group.style.softBorder,
                        color: group.style.text,
                      }}
                    >
                      {group.items.length}{' '}
                      {group.items.length === 1 ? 'Discovery' : 'Discoveries'}
                    </span>
                  </div>
                </div>

                {/* Vertical Archival Timeline Spine */}
                <div className="relative space-y-5 pl-5 sm:pl-0">
                  {/* Continuous vertical axis line */}
                  <div
                    aria-hidden="true"
                    className="absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-[#D7CBB5] via-[#DFD5C3] to-transparent sm:left-[122px]"
                  />

                  {group.items.map((discovery) => (
                    <DiscoveryTimelineRow
                      key={discovery.id}
                      discovery={discovery}
                      eraAccent={group.style.accent}
                      isSelected={selectedDiscoveryId === discovery.id}
                      onSelectDiscovery={onSelectDiscovery}
                      onViewOnMap={onViewOnMap}
                      onReadScripture={onReadScripture}
                      onSelectChurch={onSelectChurch}
                      onInspectPhoto={handleInspectPhoto}
                    />
                  ))}
                </div>
              </div>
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
   CATALOG GRID CARD
   ============================================================================ */

interface DiscoveryCardProps {
  discovery: ArchaeologicalDiscovery;
  isSelected: boolean;
  onSelectDiscovery: (discoveryId: string) => void;
  onViewOnMap: (discovery: ArchaeologicalDiscovery) => void;
  onReadScripture: (ref: { bookId: string; chapter: number; verse?: number }) => void;
  onSelectChurch: (churchId: string) => void;
  onInspectPhoto: (discovery: ArchaeologicalDiscovery, media: MediaAsset) => void;
}

function DiscoveryGridCard({
  discovery,
  isSelected,
  onSelectDiscovery,
  onViewOnMap,
  onReadScripture,
  onSelectChurch,
  onInspectPhoto,
}: DiscoveryCardProps) {
  const catStyle = CATEGORY_STYLES[discovery.category];
  const eraStyle = ERA_STYLES[discovery.era];
  const confidence = CONFIDENCE_META[discovery.confidence];
  const primaryRef = discovery.scriptureRefs[0];
  const media = getDiscoveryMedia(discovery.id);
  const enrichment = getDiscoveryEnrichment(discovery.id);

  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    setPhotoFailed(false);
  }, [media?.src]);

  const showPhoto = Boolean(media && !photoFailed);

  const linkedChurches = discovery.churchIds
    .map((id) => CHURCH_BY_ID[id])
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const topKeyFacts = (enrichment?.keyFacts ?? []).slice(0, 3);

  const externalSources = enrichment?.externalSources ?? [];
  const topSources = externalSources.slice(0, 2);
  const extraSources = externalSources.length - topSources.length;

  const topFindings = discovery.keyFindings.slice(0, 2);
  const extraFindings = discovery.keyFindings.length - topFindings.length;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#FCF9F2] transition-all duration-200 ${
        isSelected
          ? 'border-[#B8860B] ring-2 ring-[#B8860B]/45 shadow-[0_14px_32px_-16px_rgba(184,134,11,0.35)]'
          : 'border-[#E4DCCB] hover:border-[#CFC1A7] hover:shadow-[0_14px_30px_-18px_rgba(31,28,24,0.20)]'
      }`}
    >
      {/* Category Accent Hairline */}
      <div className="h-[3px] w-full" style={{ backgroundColor: catStyle.accent }} />

      {/* Verified Artifact / Site Hero Photograph Header */}
      {showPhoto && media && (
        <DiscoveryHeroPhoto
          media={media}
          title={discovery.title}
          dateCreated={discovery.dateCreated}
          variant="grid"
          onInspect={() => onInspectPhoto(discovery, media)}
          onError={() => setPhotoFailed(true)}
        />
      )}

      <div className="flex flex-1 flex-col p-5">
        {/* Top Metadata Row: Category + Era + Confidence */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: catStyle.softBg,
                borderColor: catStyle.softBorder,
                color: catStyle.text,
              }}
            >
              <CategoryIcon category={discovery.category} className="h-3 w-3" />
              <span>{catStyle.shortBadge}</span>
            </span>

            <span
              className="inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-medium"
              style={{
                backgroundColor: eraStyle.softBg,
                borderColor: eraStyle.softBorder,
                color: eraStyle.text,
              }}
            >
              {eraStyle.shortBadge}
            </span>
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

        {/* Inline Archaeological Date Stamp (fallback when hero photo is hidden) */}
        {!showPhoto && (
          <div className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#6C5F4E]">
            <Calendar className="h-3 w-3 shrink-0 text-[#9A8C79]" />
            <span className="line-clamp-1" title={discovery.dateCreated}>
              {discovery.dateCreated}
            </span>
          </div>
        )}

        {/* Title & Site / Modern Country */}
        <div className={showPhoto ? 'mt-3' : 'mt-2'}>
          <button
            type="button"
            onClick={() => onSelectDiscovery(discovery.id)}
            className="text-left font-display text-[23px] font-semibold leading-snug text-[#1F1C18] transition-colors group-hover:text-[#0F766E] cursor-pointer"
          >
            {discovery.title}
          </button>

          <p className="mt-1 flex items-start gap-1.5 text-xs text-[#6B6256]">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A8D7B]" />
            <span>
              <span className="font-medium text-[#463F36]">{discovery.siteName}</span>
              <span className="text-[#8A7F70]"> · {discovery.country}</span>
            </span>
          </p>
        </div>

        {/* Discoverer & Museum Location */}
        <div className="mt-3 space-y-1.5 rounded-xl border border-[#ECE4D5] bg-[#F7F3E9]/75 px-3 py-2.5 text-[11.5px]">
          <p className="text-[#564E43] line-clamp-1" title={`${discovery.discoveryYear} · ${discovery.discoverer}`}>
            <span className="font-mono font-semibold text-[#3C352C]">
              {discovery.discoveryYear}
            </span>
            <span className="text-[#9A8D7B]"> · </span>
            <span>{discovery.discoverer}</span>
          </p>
          <p
            className="flex items-start gap-1.5 text-[#685E51]"
            title={discovery.currentLocation}
          >
            <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8F8270]" />
            <span className="line-clamp-1">{discovery.currentLocation}</span>
          </p>
        </div>

        {/* Museum-Placard Key Facts Strip */}
        <CardKeyFactsStrip
          facts={topKeyFacts}
          ariaLabel="Key archaeological facts"
          className="mt-2.5"
        />

        {/* Biblical Significance Highlight Block */}
        <div
          className="mt-3.5 rounded-r-lg border-l-2 bg-[#F4EFE3]/85 px-3 py-2.5"
          style={{ borderLeftColor: eraStyle.accent }}
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#7A6E5E]">
            Biblical Significance
          </p>
          <p className="mt-1 font-serif text-[13px] leading-relaxed text-[#3C352C] line-clamp-3">
            {discovery.biblicalSignificance}
          </p>
        </div>

        {/* Top 2 Key Findings Preview */}
        <div className="mt-3.5 space-y-1.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#8A7F70]">
            Key Findings
          </p>
          <ul className="space-y-1.5 text-[12px] leading-relaxed text-[#463F36]">
            {topFindings.map((finding, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45"
                  style={{ backgroundColor: catStyle.accent }}
                />
                <span className="line-clamp-2">{finding}</span>
              </li>
            ))}
          </ul>
          {extraFindings > 0 && (
            <button
              type="button"
              onClick={() => onSelectDiscovery(discovery.id)}
              className="text-[11px] font-medium text-[#0F766E] hover:underline cursor-pointer"
            >
              +{extraFindings} more {extraFindings === 1 ? 'finding' : 'findings'} in full
              dossier →
            </button>
          )}
        </div>

        {/* Linked Biblical Churches Pills */}
        {linkedChurches.length > 0 && (
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            {linkedChurches.map((church) => (
              <button
                key={church.id}
                type="button"
                onClick={() => onSelectChurch(church.id)}
                className="inline-flex items-center gap-1 rounded-md border border-[#8C2F39]/25 bg-[#8C2F39]/[0.07] px-2 py-0.5 text-[11px] font-medium text-[#7D2630] transition-colors hover:bg-[#8C2F39]/[0.14] cursor-pointer"
              >
                <ChurchIcon className="h-3 w-3" />
                <span>{church.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* Clickable Scripture Reference Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {discovery.scriptureRefs.map((ref) => (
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
        </div>

        {/* Anchored Footer: External Sources + Primary Actions */}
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
                    onClick={() => onSelectDiscovery(discovery.id)}
                    className="inline-flex items-center rounded-md border border-dashed border-[#D6C9B2] bg-[#FAF6EC] px-2 py-0.5 text-[10.5px] font-medium text-[#6B6256] transition-colors hover:border-[#B8860B]/60 hover:bg-[#F3EBD8] hover:text-[#1F1C18] cursor-pointer"
                  >
                    +{extraSources} more in dossier
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5 border-t border-[#ECE4D5] pt-3.5">
            <button
              type="button"
              onClick={() => onSelectDiscovery(discovery.id)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#1F1C18] px-3 py-2 text-[11.5px] font-semibold text-[#FAF6ED] transition-colors hover:bg-[#38322A] cursor-pointer"
            >
              <span>Full Dossier</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onViewOnMap(discovery)}
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#DDD2BE] bg-[#F7F3E9] px-2.5 py-2 text-[11.5px] font-medium text-[#3F372E] transition-colors hover:border-[#C5B599] hover:bg-[#EFE7D7] cursor-pointer"
            >
              <MapPin className="h-3.5 w-3.5 text-[#0F766E]" />
              <span>Locate on Map</span>
            </button>

            {primaryRef && (
              <button
                type="button"
                onClick={() => onReadScripture(toScriptureTarget(primaryRef))}
                title={`Open ${primaryRef.label} in Bible Reader`}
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

/* ============================================================================
   CHRONOLOGICAL TIMELINE ROW CARD
   ============================================================================ */

interface DiscoveryTimelineRowProps extends DiscoveryCardProps {
  eraAccent: string;
}

function DiscoveryTimelineRow({
  discovery,
  eraAccent,
  isSelected,
  onSelectDiscovery,
  onViewOnMap,
  onReadScripture,
  onSelectChurch,
  onInspectPhoto,
}: DiscoveryTimelineRowProps) {
  const catStyle = CATEGORY_STYLES[discovery.category];
  const eraStyle = ERA_STYLES[discovery.era];
  const confidence = CONFIDENCE_META[discovery.confidence];
  const primaryRef = discovery.scriptureRefs[0];
  const media = getDiscoveryMedia(discovery.id);
  const enrichment = getDiscoveryEnrichment(discovery.id);

  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    setPhotoFailed(false);
  }, [media?.src]);

  const showPhoto = Boolean(media && !photoFailed);

  const linkedChurches = discovery.churchIds
    .map((id) => CHURCH_BY_ID[id])
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const topKeyFacts = (enrichment?.keyFacts ?? []).slice(0, 3);
  const externalSources = enrichment?.externalSources ?? [];
  const topSources = externalSources.slice(0, 3);
  const extraSources = externalSources.length - topSources.length;

  const topFindings = discovery.keyFindings.slice(0, 2);
  const extraFindings = discovery.keyFindings.length - topFindings.length;
  const anchorYear = formatTimelineYear(discovery.yearSort);

  return (
    <div className="relative flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-6">
      {/* Left Chronological Anchor Spine */}
      <div className="relative flex items-center sm:w-[122px] sm:shrink-0 sm:flex-col sm:items-end sm:pt-5 sm:pr-6">
        {/* Node on vertical axis */}
        <span
          aria-hidden="true"
          className="absolute top-1/2 -left-[20px] h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-[#FCF9F2] shadow-xs sm:top-[26px] sm:right-[-7px] sm:left-auto sm:translate-y-0"
          style={{ backgroundColor: eraAccent }}
        />

        <div className="inline-flex items-center gap-2 sm:flex-col sm:items-end sm:gap-0.5">
          <span
            className="rounded-md border border-[#E4DCCB] bg-[#FCF9F2] px-2 py-0.5 font-mono text-xs font-semibold shadow-2xs"
            style={{ color: eraAccent }}
          >
            {anchorYear}
          </span>
          <span className="font-mono text-[10px] text-[#8A7F70]">
            Found {discovery.discoveryYear}
          </span>
        </div>
      </div>

      {/* Archival Timeline Placard Card */}
      <article
        className={`group flex-1 overflow-hidden rounded-2xl border bg-[#FCF9F2] transition-all duration-200 ${
          isSelected
            ? 'border-[#B8860B] ring-2 ring-[#B8860B]/45 shadow-[0_14px_32px_-16px_rgba(184,134,11,0.35)]'
            : 'border-[#E4DCCB] hover:border-[#CFC1A7] hover:shadow-[0_12px_28px_-18px_rgba(31,28,24,0.20)]'
        }`}
      >
        <div className="p-5 sm:p-6">
          {/* Header Badges */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: catStyle.softBg,
                  borderColor: catStyle.softBorder,
                  color: catStyle.text,
                }}
              >
                <CategoryIcon category={discovery.category} className="h-3 w-3" />
                <span>{catStyle.shortBadge}</span>
              </span>

              <span
                className="inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-medium"
                style={{
                  backgroundColor: eraStyle.softBg,
                  borderColor: eraStyle.softBorder,
                  color: eraStyle.text,
                }}
              >
                {eraStyle.shortBadge}
              </span>

              <span className="inline-flex items-center gap-1 rounded-full border border-[#E6DEC9] bg-[#F5EFE3] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#5A5044]">
                <Calendar className="h-3 w-3 text-[#8E816F]" />
                <span>{discovery.dateCreated}</span>
              </span>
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

          {/* 2-Column Editorial Split on Large Screens */}
          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-7">
            {/* Left Column: Framed Artifact Photo + Title, Provenance, Key Facts, Biblical Significance */}
            <div className="space-y-3.5 lg:col-span-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                {showPhoto && media && (
                  <DiscoveryHeroPhoto
                    media={media}
                    title={discovery.title}
                    dateCreated={discovery.dateCreated}
                    variant="timeline"
                    onInspect={() => onInspectPhoto(discovery, media)}
                    onError={() => setPhotoFailed(true)}
                  />
                )}

                <div className="min-w-0 flex-1 space-y-2.5">
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectDiscovery(discovery.id)}
                      className="text-left font-display text-2xl font-semibold leading-snug text-[#1F1C18] transition-colors group-hover:text-[#0F766E] sm:text-[26px] cursor-pointer"
                    >
                      {discovery.title}
                    </button>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6B6256]">
                      <span className="inline-flex items-center gap-1 font-medium text-[#463F36]">
                        <MapPin className="h-3.5 w-3.5 text-[#9A8D7B]" />
                        {discovery.siteName}, {discovery.country}
                      </span>
                      <span className="text-[#C6BA9F]">·</span>
                      <span className="text-[#7D7264]">{discovery.modernLocation}</span>
                    </p>
                  </div>

                  {/* Discoverer & Current Museum Metadata */}
                  <div className="flex flex-wrap gap-1.5 text-[11.5px]">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE2D3] bg-[#F7F3E9] px-2.5 py-1 text-[#52493E]">
                      <Compass className="h-3.5 w-3.5 shrink-0 text-[#8F8270]" />
                      <span>
                        <strong className="font-mono font-semibold text-[#2E2922]">
                          {discovery.discoveryYear}
                        </strong>{' '}
                        · {discovery.discoverer}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE2D3] bg-[#F7F3E9] px-2.5 py-1 text-[#5A5044]">
                      <Building2 className="h-3.5 w-3.5 shrink-0 text-[#8F8270]" />
                      <span>{discovery.currentLocation}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Museum-Placard Key Facts (Top 3) */}
              {topKeyFacts.length > 0 && (
                <dl
                  aria-label="Key archaeological facts"
                  className={`grid grid-cols-1 gap-2 ${
                    topKeyFacts.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                  }`}
                >
                  {topKeyFacts.map((fact, idx) => (
                    <div
                      key={`${fact.label}-${idx}`}
                      className="rounded-xl border border-[#E6DEC9] bg-[#F7F2E7] px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]"
                    >
                      <dt className="truncate text-[9.5px] font-semibold uppercase tracking-[0.11em] text-[#8A7F70]">
                        {fact.label}
                      </dt>
                      <dd
                        title={fact.value}
                        className="mt-0.5 line-clamp-2 text-[12px] font-medium leading-snug text-[#26211C]"
                      >
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {/* Biblical Significance Highlight Block */}
              <div
                className="rounded-r-lg border-l-2 bg-[#F4EFE3]/85 px-3.5 py-2.5"
                style={{ borderLeftColor: eraStyle.accent }}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#7A6E5E]">
                  Biblical Significance
                </p>
                <p className="mt-1 font-serif text-[13.5px] leading-relaxed text-[#38322A]">
                  {discovery.biblicalSignificance}
                </p>
              </div>
            </div>

            {/* Right Column: Top 2 Key Findings, Linked Churches, Scripture Refs, External Citations, Actions */}
            <div className="flex flex-col justify-between space-y-4 lg:col-span-5 lg:border-l lg:border-[#EDE5D6] lg:pl-6">
              <div className="space-y-3.5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#8A7F70]">
                    Key Findings
                  </p>
                  <ul className="mt-1.5 space-y-1.5 text-[12.5px] leading-relaxed text-[#433C33]">
                    {topFindings.map((finding, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45"
                          style={{ backgroundColor: catStyle.accent }}
                        />
                        <span className="line-clamp-3">{finding}</span>
                      </li>
                    ))}
                  </ul>
                  {extraFindings > 0 && (
                    <button
                      type="button"
                      onClick={() => onSelectDiscovery(discovery.id)}
                      className="mt-1.5 text-[11px] font-medium text-[#0F766E] hover:underline cursor-pointer"
                    >
                      +{extraFindings} more {extraFindings === 1 ? 'finding' : 'findings'}{' '}
                      in dossier →
                    </button>
                  )}
                </div>

                {/* Linked Biblical Churches */}
                {linkedChurches.length > 0 && (
                  <div>
                    <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#8A7F70]">
                      Linked Biblical Churches
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {linkedChurches.map((church) => (
                        <button
                          key={church.id}
                          type="button"
                          onClick={() => onSelectChurch(church.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-[#8C2F39]/25 bg-[#8C2F39]/[0.07] px-2 py-0.5 text-[11px] font-medium text-[#7D2630] transition-colors hover:bg-[#8C2F39]/[0.14] cursor-pointer"
                        >
                          <ChurchIcon className="h-3 w-3" />
                          <span>{church.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Scripture References */}
                <div>
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#8A7F70]">
                    Scripture References
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {discovery.scriptureRefs.map((ref) => (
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
                  </div>
                </div>

                {/* External Citations / Sources */}
                {topSources.length > 0 && (
                  <div>
                    <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#8A7F70]">
                      External Citations
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {topSources.map((source, idx) => (
                        <ExternalSourcePill key={`${source.url}-${idx}`} citation={source} />
                      ))}
                      {extraSources > 0 && (
                        <button
                          type="button"
                          onClick={() => onSelectDiscovery(discovery.id)}
                          className="inline-flex items-center rounded-md border border-dashed border-[#D6C9B2] bg-[#FAF6EC] px-2 py-0.5 text-[10.5px] font-medium text-[#6B6256] transition-colors hover:border-[#B8860B]/60 hover:bg-[#F3EBD8] hover:text-[#1F1C18] cursor-pointer"
                        >
                          +{extraSources} more in dossier
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center gap-1.5 border-t border-[#ECE4D5] pt-3.5">
                <button
                  type="button"
                  onClick={() => onSelectDiscovery(discovery.id)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#1F1C18] px-3 py-2 text-[11.5px] font-semibold text-[#FAF6ED] transition-colors hover:bg-[#38322A] cursor-pointer"
                >
                  <span>Full Dossier</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onViewOnMap(discovery)}
                  className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#DDD2BE] bg-[#F7F3E9] px-2.5 py-2 text-[11.5px] font-medium text-[#3F372E] transition-colors hover:border-[#C5B599] hover:bg-[#EFE7D7] cursor-pointer"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#0F766E]" />
                  <span>Locate on Map</span>
                </button>

                {primaryRef && (
                  <button
                    type="button"
                    onClick={() => onReadScripture(toScriptureTarget(primaryRef))}
                    title={`Open ${primaryRef.label} in Bible Reader`}
                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#DDD2BE] bg-[#FCF9F2] px-2.5 py-2 text-[11.5px] font-medium text-[#52483C] transition-colors hover:border-[#C5B599] hover:bg-[#F3ECE0] hover:text-[#1F1C18] cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#B8860B]" />
                    <span>Read Scripture</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export default ArchaeologyView;
