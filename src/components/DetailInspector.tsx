import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  Church as ChurchIcon,
  Compass,
  Copy,
  Crosshair,
  ExternalLink,
  Flame,
  Globe,
  Globe2,
  Info,
  Landmark,
  Layers,
  Library,
  MapPin,
  Maximize2,
  Route as RouteIcon,
  Scale,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type {
  ArchaeologicalDiscovery,
  Church,
  CitationSourceType,
  EntityEnrichment,
  ExternalCitation,
  GeocodedPlace,
  KeyFact,
  MediaAsset,
  ScriptureRef,
  SelectedEntity,
} from '../types/atlas';
import { BIBLE_BOOK_BY_OSIS } from '../data/bibleBooks';
import { CHURCHES, CHURCH_BY_ID, CHURCH_GROUP_META } from '../data/churches';
import {
  ARCHAEOLOGICAL_DISCOVERIES,
  DISCOVERY_BY_ID,
  DISCOVERY_CATEGORY_META,
  HISTORICAL_ERA_META,
} from '../data/archaeology';
import { ROUTE_BY_ID } from '../data/routes';
import { getChurchMedia, getDiscoveryMedia } from '../data/mediaCatalog';
import { getDiscoveryEnrichment } from '../data/discoveryEnrichment';
import { getChurchEnrichment } from '../data/churchEnrichment';
import { ImageLightbox } from './ImageLightbox';

export interface DetailInspectorProps {
  selectedEntity: SelectedEntity;
  placesById: Record<string, GeocodedPlace>;
  placeToChurchId: Record<string, string>;
  placeToDiscoveryIds: Record<string, string[]>;
  onClose: () => void;
  onSelectEntity: (entity: SelectedEntity) => void;
  onJumpToScripture: (ref: { bookId: string; chapter: number; verse?: number }) => void;
  onFocusOnMap: (lat: number, lng: number, zoom?: number) => void;
  onToggleRoute?: (routeId: string) => void;
  activeRouteIds?: string[];
}

interface ParsedOsisVerse {
  raw: string;
  bookId: string;
  bookName: string;
  bookAbbr: string;
  chapter: number;
  verse: number;
  label: string;
}

const CHURCH_CONFIDENCE_META: Record<
  Church['confidence'],
  { label: string; description: string; className: string }
> = {
  certain: {
    label: 'Certain Site',
    description: 'Firmly identified ancient site confirmed by historical and archaeological evidence.',
    className: 'bg-[#EFF7F6] text-[#0F766E] border-[#BCE0DC]',
  },
  probable: {
    label: 'Probable Site',
    description: 'Strongly supported by historical geography and local ancient evidence.',
    className: 'bg-[#FDF6E3] text-[#855E06] border-[#E4C77B]',
  },
  traditional: {
    label: 'Traditional Site',
    description: 'Associated via early Christian memory and historical tradition.',
    className: 'bg-[#F4EFE4] text-[#6B6256] border-[#DFD5C3]',
  },
};

const DISCOVERY_CONFIDENCE_META: Record<
  ArchaeologicalDiscovery['confidence'],
  { label: string; className: string }
> = {
  confirmed: {
    label: 'Confirmed',
    className: 'bg-[#EFF7F6] text-[#0F766E] border-[#BCE0DC]',
  },
  'strong-consensus': {
    label: 'Strong Consensus',
    className: 'bg-[#EEF5F1] text-[#1F6B5C] border-[#C4DDD3]',
  },
  debated: {
    label: 'Debated',
    className: 'bg-[#FDF6E3] text-[#855E06] border-[#E4C77B]',
  },
  traditional: {
    label: 'Traditional',
    className: 'bg-[#F4EFE4] text-[#6B6256] border-[#DFD5C3]',
  },
};

const CITATION_TYPE_META: Record<
  CitationSourceType,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeClass: string;
    hoverBorderClass: string;
  }
> = {
  museum: {
    label: 'Museum Collection',
    icon: Landmark,
    badgeClass: 'border-[#BCE0DC] bg-[#EFF7F6] text-[#0F766E]',
    hoverBorderClass: 'hover:border-[#0F766E]/55',
  },
  unesco: {
    label: 'UNESCO World Heritage',
    icon: Award,
    badgeClass: 'border-[#E4C77B] bg-[#FDF6E3] text-[#855E06]',
    hoverBorderClass: 'hover:border-[#B8860B]/60',
  },
  'primary-source': {
    label: 'Primary Source',
    icon: ScrollText,
    badgeClass: 'border-[#E8CFAF] bg-[#FBF3E8] text-[#9A5B13]',
    hoverBorderClass: 'hover:border-[#B45309]/55',
  },
  'excavation-report': {
    label: 'Excavation Report',
    icon: Compass,
    badgeClass: 'border-[#B7DFCC] bg-[#EEF7F2] text-[#16654B]',
    hoverBorderClass: 'hover:border-[#059669]/55',
  },
  encyclopedia: {
    label: 'Encyclopedia',
    icon: BookOpen,
    badgeClass: 'border-[#C7CEE8] bg-[#F1F3FA] text-[#3B4B8C]',
    hoverBorderClass: 'hover:border-[#4F46E5]/45',
  },
  reference: {
    label: 'Reference',
    icon: Globe,
    badgeClass: 'border-[#DDD4C2] bg-[#F4EFE4] text-[#5F564A]',
    hoverBorderClass: 'hover:border-[#8A7F70]/65',
  },
};

// Precomputed bidirectional Church <-> Discovery maps for O(1) lookup without missing any link
const CHURCH_LINKED_DISCOVERY_IDS: Record<string, string[]> = (() => {
  const map: Record<string, Set<string>> = {};
  for (const church of CHURCHES) {
    map[church.id] = new Set(church.discoveryIds);
  }
  for (const discovery of ARCHAEOLOGICAL_DISCOVERIES) {
    for (const churchId of discovery.churchIds) {
      if (!map[churchId]) {
        map[churchId] = new Set();
      }
      map[churchId].add(discovery.id);
    }
  }
  return Object.fromEntries(
    Object.entries(map).map(([k, v]) => [k, Array.from(v)]),
  );
})();

const DISCOVERY_LINKED_CHURCH_IDS: Record<string, string[]> = (() => {
  const map: Record<string, Set<string>> = {};
  for (const discovery of ARCHAEOLOGICAL_DISCOVERIES) {
    map[discovery.id] = new Set(discovery.churchIds);
  }
  for (const church of CHURCHES) {
    for (const discoveryId of church.discoveryIds) {
      if (!map[discoveryId]) {
        map[discoveryId] = new Set();
      }
      map[discoveryId].add(church.id);
    }
  }
  return Object.fromEntries(
    Object.entries(map).map(([k, v]) => [k, Array.from(v)]),
  );
})();

function formatCoords(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(3)}° ${latDir}, ${Math.abs(lng).toFixed(3)}° ${lngDir}`;
}

function formatPlaceType(type: string): string {
  return type
    .split(/\s+/)
    .map((word) => (word.length > 0 ? word[0].toUpperCase() + word.slice(1) : word))
    .join(' ');
}

function formatModernLocationWithCountry(modernLocation: string, country: string): string {
  if (!modernLocation) return country;
  if (!country) return modernLocation;
  if (modernLocation.toLowerCase().includes(country.toLowerCase())) {
    return modernLocation;
  }
  return `${modernLocation}, ${country}`;
}

function parseOsisVerse(osisRef: string): ParsedOsisVerse | null {
  const parts = osisRef.split('.');
  if (parts.length < 3) return null;
  const [osisBook, chapterStr, verseStr] = parts;
  const book = BIBLE_BOOK_BY_OSIS[osisBook];
  const chapter = Number.parseInt(chapterStr, 10);
  const verse = Number.parseInt(verseStr, 10);
  if (!book || Number.isNaN(chapter) || Number.isNaN(verse)) return null;
  return {
    raw: osisRef,
    bookId: book.id,
    bookName: book.name,
    bookAbbr: book.abbr,
    chapter,
    verse,
    label: `${book.abbr} ${chapter}:${verse}`,
  };
}

function getPlaceConfidenceMeta(score: number): {
  label: string;
  pct: number;
  barColor: string;
  badgeClass: string;
} {
  if (score >= 900) {
    return {
      label: 'High Confidence',
      pct: 100,
      barColor: '#0F766E',
      badgeClass: 'bg-[#EFF7F6] text-[#0F766E] border-[#BCE0DC]',
    };
  }
  if (score >= 500) {
    return {
      label: 'Probable Identification',
      pct: Math.min(92, Math.max(55, Math.round((score / 1000) * 100))),
      barColor: '#B8860B',
      badgeClass: 'bg-[#FDF6E3] text-[#855E06] border-[#E4C77B]',
    };
  }
  if (score >= 200) {
    return {
      label: 'Plausible Site',
      pct: Math.min(54, Math.max(25, Math.round((score / 1000) * 100))),
      barColor: '#B45309',
      badgeClass: 'bg-[#FBF3E8] text-[#9A5B13] border-[#E8CFAF]',
    };
  }
  return {
    label: 'Uncertain / Tentative',
    pct: Math.max(10, Math.round((Math.max(0, score) / 1000) * 100)),
    barColor: '#8C2F39',
    badgeClass: 'bg-[#FBF1F2] text-[#8C2F39] border-[#E8C6CA]',
  };
}

function getEntityLabel(
  entity: NonNullable<SelectedEntity>,
  placesById: Record<string, GeocodedPlace>,
): string {
  if (entity.type === 'church') {
    return CHURCH_BY_ID[entity.id]?.name ?? 'Church';
  }
  if (entity.type === 'discovery') {
    return DISCOVERY_BY_ID[entity.id]?.title ?? 'Discovery';
  }
  return placesById[entity.id]?.name ?? 'Place';
}

function SectionHeading({
  icon,
  title,
  count,
  rightSlot,
}: {
  icon: React.ReactNode;
  title: string;
  count?: number;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-2 pb-2 mb-3 border-b border-[#E4DCCB]">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-[#8C2F39] shrink-0">{icon}</span>
        <h3 className="font-display text-[17px] font-semibold tracking-tight text-[#1F1C18] truncate">
          {title}
        </h3>
        {typeof count === 'number' && (
          <span className="inline-flex items-center justify-center rounded-full bg-[#EFE9DC] px-2 py-0.5 text-[11px] font-medium text-[#6B6256] tabular-nums">
            {count}
          </span>
        )}
      </div>
      {rightSlot}
    </div>
  );
}

function CoordinatePill({ lat, lng }: { lat: number; lng: number }) {
  const [copied, setCopied] = useState(false);
  const formatted = formatCoords(lat, lng);

  const handleCopy = () => {
    const raw = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(raw).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
      }).catch(() => {});
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Copy decimal coordinates"
      className="group inline-flex items-center gap-1.5 rounded-md border border-[#E4DCCB] bg-[#F8F5EE] px-2 py-1 font-mono text-[11.5px] text-[#6B6256] transition-colors hover:border-[#CBBFA8] hover:text-[#1F1C18]"
    >
      <Compass className="h-3.5 w-3.5 text-[#8A7F70] group-hover:text-[#B8860B] transition-colors" />
      <span>{formatted}</span>
      {copied ? (
        <Check className="h-3 w-3 text-[#0F766E]" />
      ) : (
        <Copy className="h-3 w-3 opacity-0 group-hover:opacity-70 transition-opacity" />
      )}
    </button>
  );
}

function HeroPhotoCard({
  media,
  title,
  onInspect,
}: {
  media: MediaAsset;
  title: string;
  onInspect: () => void;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setImageError(false);
        setImageLoaded(true);
      } else {
        setImageError(true);
      }
    } else {
      setImageError(false);
      setImageLoaded(false);
    }
  }, [media.src]);

  if (imageError) return null;

  return (
    <figure className="overflow-hidden rounded-2xl border border-[#DFD5C3] bg-[#F7F2E7] shadow-[0_6px_22px_rgba(31,28,24,0.08)]">
      <button
        type="button"
        onClick={onInspect}
        aria-label={`Inspect photograph: ${title}`}
        className="group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8860B]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE2D3] cursor-zoom-in">
          {!imageLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#EFE9DC] via-[#E7DFCE] to-[#EFE9DC]"
            />
          )}
          <img
            ref={imgRef}
            src={media.src}
            alt={media.alt}
            loading="eager"
            decoding="async"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14110E]/55 via-transparent to-[#14110E]/10 opacity-70 transition-opacity duration-300 group-hover:opacity-95"
          />
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#FCF9F2]/30 bg-[#14110E]/72 px-2.5 py-1 text-[11px] font-medium text-[#FCF9F2] shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:border-[#D4A537]/65 group-hover:bg-[#14110E]/90">
            <Maximize2 className="h-3 w-3 text-[#EBD08A]" />
            <span>Inspect Photo</span>
          </span>
        </div>

        {/* Museum Archival Caption Strip */}
        <figcaption className="border-t border-[#E4DCCB] bg-[#F8F5EE] px-3.5 py-2.5 transition-colors group-hover:bg-[#F5EFE2]">
          {media.caption && (
            <p className="font-serif text-[12.5px] leading-[1.52] text-[#3F372C]">
              {media.caption}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[11px] text-[#7D7263]">
            <span
              className="inline-flex items-center gap-1.5 min-w-0 max-w-[250px]"
              title={media.credit}
            >
              <Camera className="h-3 w-3 shrink-0 text-[#9B8F7E]" />
              <span className="truncate">{media.credit}</span>
            </span>
            {media.license && (
              <span className="inline-flex items-center rounded-full border border-[#DFD5C3] bg-[#FCF9F2] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#6B6256] shrink-0">
                {media.license}
              </span>
            )}
          </div>
        </figcaption>
      </button>
    </figure>
  );
}

function KeyFactsPlacard({
  facts,
  accent = 'gold',
}: {
  facts: KeyFact[];
  accent?: 'gold' | 'teal';
}) {
  if (facts.length === 0) return null;

  // Compute responsive 2-column spans so long values breathe and no row has an orphan gap
  const spans = facts.map((fact) => (fact.value.length > 68 ? 2 : 1));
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

  return (
    <section aria-label="At-a-Glance Key Facts">
      <div className="mb-2 flex items-center gap-2">
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${
            accent === 'teal' ? 'bg-[#0F766E]' : 'bg-[#B8860B]'
          }`}
        />
        <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#7D7263]">
          At-a-Glance Key Facts
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-[#E4DCCB]" />
      </div>

      <dl className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
        {facts.map((fact, idx) => (
          <div
            key={`${fact.label}-${idx}`}
            className={`rounded-xl border border-[#E4DCCB] bg-[#F7F2E7] px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] ${
              spans[idx] === 2 ? 'min-[360px]:col-span-2' : ''
            }`}
          >
            <dt className="text-[10px] font-semibold uppercase tracking-[0.11em] text-[#8A7F70]">
              {fact.label}
            </dt>
            <dd className="mt-1 text-[12.75px] font-medium leading-[1.45] text-[#1F1C18]">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ExternalSourcesSection({
  sources,
  title = 'External Sources & Further Reading',
}: {
  sources: ExternalCitation[];
  title?: string;
}) {
  if (sources.length === 0) return null;

  return (
    <section>
      <SectionHeading
        icon={<Library className="h-4 w-4 text-[#8C2F39]" />}
        title={title}
        count={sources.length}
      />
      <div className="space-y-2.5">
        {sources.map((citation, idx) => {
          const meta = CITATION_TYPE_META[citation.type] ?? CITATION_TYPE_META.reference;
          const Icon = meta.icon;
          return (
            <a
              key={`${citation.url}-${idx}`}
              href={citation.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group block rounded-xl border border-[#E4DCCB] bg-[#F8F5EE] p-3.5 transition-all hover:bg-[#FCF9F2] hover:shadow-[0_3px_14px_rgba(31,28,24,0.07)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B]/60 ${meta.hoverBorderClass}`}
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold tracking-wide ${meta.badgeClass}`}
                    >
                      <Icon className="h-3 w-3 shrink-0" />
                      {meta.label}
                    </span>
                  </div>
                  <div className="text-[13.5px] font-semibold leading-snug text-[#1F1C18] transition-colors group-hover:text-[#8C2F39]">
                    {citation.title}
                  </div>
                  <div className="mt-0.5 text-[11.5px] font-medium text-[#7D7263]">
                    {citation.publisher}
                  </div>
                  {citation.note && (
                    <p className="mt-1.5 text-[12.25px] leading-[1.55] text-[#5C5348]">
                      {citation.note}
                    </p>
                  )}
                </div>
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E4DCCB] bg-[#FCF9F2] text-[#8A7F70] transition-colors group-hover:border-[#8C2F39]/35 group-hover:text-[#8C2F39]">
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}

function ScriptureRefList({
  refs,
  onJumpToScripture,
}: {
  refs: ScriptureRef[];
  onJumpToScripture: DetailInspectorProps['onJumpToScripture'];
}) {
  if (refs.length === 0) return null;

  return (
    <div className="space-y-2">
      {refs.map((ref, idx) => (
        <button
          key={`${ref.bookId}-${ref.chapter}-${ref.verseStart ?? 0}-${idx}`}
          type="button"
          onClick={() =>
            onJumpToScripture({
              bookId: ref.bookId,
              chapter: ref.chapter,
              verse: ref.verseStart,
            })
          }
          className="group w-full text-left rounded-xl border border-[#E4DCCB] bg-[#F8F5EE] px-3.5 py-2.5 transition-all hover:border-[#8C2F39]/50 hover:bg-[#FCF5F4] hover:shadow-[0_2px_10px_rgba(140,47,57,0.06)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B]/60"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <BookOpen className="h-3.5 w-3.5 text-[#8C2F39] shrink-0" />
                <span className="text-[13.5px] font-semibold text-[#1F1C18] group-hover:text-[#8C2F39] transition-colors">
                  {ref.label}
                </span>
              </div>
              {ref.note && (
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#6B6256]">
                  {ref.note}
                </p>
              )}
            </div>
            <span className="mt-0.5 inline-flex items-center gap-0.5 shrink-0 rounded-md bg-[#FCF9F2] border border-[#E4DCCB] px-2 py-0.5 text-[11px] font-medium text-[#6B6256] group-hover:border-[#8C2F39]/35 group-hover:text-[#8C2F39] transition-colors">
              Read
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}

export const DetailInspector: React.FC<DetailInspectorProps> = ({
  selectedEntity,
  placesById,
  placeToChurchId,
  placeToDiscoveryIds,
  onClose,
  onSelectEntity,
  onJumpToScripture,
  onFocusOnMap,
  onToggleRoute,
  activeRouteIds = [],
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [navHistory, setNavHistory] = useState<NonNullable<SelectedEntity>[]>([]);
  const pendingInternalTargetRef = useRef<NonNullable<SelectedEntity> | null>(null);
  const [showAllPlaceVerses, setShowAllPlaceVerses] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    media: MediaAsset;
    title: string;
    subtitle?: string;
  } | null>(null);

  // Reset scroll, lightbox, and manage back-navigation stack whenever selectedEntity changes
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    setShowAllPlaceVerses(false);
    setLightboxState(null);

    if (!selectedEntity) {
      setNavHistory([]);
      pendingInternalTargetRef.current = null;
      return;
    }

    const pending = pendingInternalTargetRef.current;
    if (
      pending &&
      pending.type === selectedEntity.type &&
      pending.id === selectedEntity.id
    ) {
      pendingInternalTargetRef.current = null;
    } else {
      // External selection (e.g., map click or search): clear stale drawer trail
      setNavHistory([]);
      pendingInternalTargetRef.current = null;
    }
  }, [selectedEntity?.type, selectedEntity?.id]);

  // Close drawer on Escape if not already handled by a higher modal (e.g., ImageLightbox, SearchCommand)
  useEffect(() => {
    if (!selectedEntity || lightboxState) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedEntity, lightboxState, onClose]);

  const navigateCrossLink = (
    target: NonNullable<SelectedEntity>,
    focusCoords?: { lat: number; lng: number; zoom?: number },
  ) => {
    if (
      selectedEntity &&
      (selectedEntity.type !== target.type || selectedEntity.id !== target.id)
    ) {
      setNavHistory((prev) => [...prev.slice(-7), selectedEntity]);
      pendingInternalTargetRef.current = target;
    }
    onSelectEntity(target);
    if (focusCoords) {
      onFocusOnMap(focusCoords.lat, focusCoords.lng, focusCoords.zoom);
    }
  };

  const handleGoBack = () => {
    if (navHistory.length === 0) return;
    const previous = navHistory[navHistory.length - 1];
    setNavHistory((prev) => prev.slice(0, -1));
    pendingInternalTargetRef.current = previous;
    onSelectEntity(previous);
    if (previous.type === 'church') {
      const c = CHURCH_BY_ID[previous.id];
      if (c) onFocusOnMap(c.lat, c.lng, 9);
    } else if (previous.type === 'discovery') {
      const d = DISCOVERY_BY_ID[previous.id];
      if (d) onFocusOnMap(d.lat, d.lng, 10);
    } else if (previous.type === 'place') {
      const p = placesById[previous.id];
      if (p) onFocusOnMap(p.lat, p.lng, 10);
    }
  };

  const resolvedChurch: Church | null =
    selectedEntity?.type === 'church' ? (CHURCH_BY_ID[selectedEntity.id] ?? null) : null;

  const resolvedDiscovery: ArchaeologicalDiscovery | null =
    selectedEntity?.type === 'discovery'
      ? (DISCOVERY_BY_ID[selectedEntity.id] ?? null)
      : null;

  const resolvedPlace: GeocodedPlace | null =
    selectedEntity?.type === 'place' ? (placesById[selectedEntity.id] ?? null) : null;

  const churchMedia = resolvedChurch ? getChurchMedia(resolvedChurch.id) : undefined;
  const churchEnrichment = resolvedChurch
    ? getChurchEnrichment(resolvedChurch.id)
    : undefined;

  const discoveryMedia = resolvedDiscovery
    ? getDiscoveryMedia(resolvedDiscovery.id)
    : undefined;
  const discoveryEnrichment = resolvedDiscovery
    ? getDiscoveryEnrichment(resolvedDiscovery.id)
    : undefined;

  const churchLinkedDiscoveries = useMemo(() => {
    if (!resolvedChurch) return [];
    const ids = CHURCH_LINKED_DISCOVERY_IDS[resolvedChurch.id] ?? resolvedChurch.discoveryIds;
    return ids
      .map((id) => DISCOVERY_BY_ID[id])
      .filter((d): d is ArchaeologicalDiscovery => Boolean(d));
  }, [resolvedChurch]);

  const discoveryLinkedChurches = useMemo(() => {
    if (!resolvedDiscovery) return [];
    const ids =
      DISCOVERY_LINKED_CHURCH_IDS[resolvedDiscovery.id] ?? resolvedDiscovery.churchIds;
    return ids
      .map((id) => CHURCH_BY_ID[id])
      .filter((c): c is Church => Boolean(c));
  }, [resolvedDiscovery]);

  const placeParsedVerses = useMemo(() => {
    if (!resolvedPlace) return [];
    return (resolvedPlace.sampleVerses ?? [])
      .map(parseOsisVerse)
      .filter((v): v is ParsedOsisVerse => Boolean(v));
  }, [resolvedPlace]);

  if (!selectedEntity) return null;
  if (!resolvedChurch && !resolvedDiscovery && !resolvedPlace) return null;

  const previousEntity = navHistory.length > 0 ? navHistory[navHistory.length - 1] : null;
  const headerBreadcrumb =
    selectedEntity.type === 'church'
      ? 'Biblical Church Profile'
      : selectedEntity.type === 'discovery'
        ? 'Archaeological Record'
        : 'Geocoded Biblical Place';

  return (
    <>
      {/* Subtle backdrop on mobile so tapping outside closes the drawer */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-[1090] bg-[#1F1C18]/35 backdrop-blur-[1px] sm:hidden"
      />

      <aside
        role="complementary"
        aria-label="Entity Detail Inspector"
        className="fixed inset-y-0 right-0 z-[1100] flex w-full flex-col bg-[#FCF9F2] text-[#1F1C18] border-l border-[#DFD5C3] shadow-[-12px_0_40px_rgba(31,28,24,0.16)] sm:w-[445px] lg:w-[485px]"
      >
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-[#E4DCCB] bg-[#F8F5EE]/95 px-4 py-2.5 backdrop-blur-sm shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            {previousEntity ? (
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DFD5C3] bg-[#FCF9F2] px-2.5 py-1 text-[12px] font-medium text-[#1F1C18] transition-colors hover:border-[#B8860B] hover:text-[#855E06] max-w-[290px]"
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#8A7F70]" />
                <span className="truncate">
                  Back to {getEntityLabel(previousEntity, placesById)}
                </span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#6B6256]">
                {selectedEntity.type === 'church' && (
                  <ChurchIcon className="h-3.5 w-3.5 text-[#B8860B]" />
                )}
                {selectedEntity.type === 'discovery' && (
                  <Landmark className="h-3.5 w-3.5 text-[#0F766E]" />
                )}
                {selectedEntity.type === 'place' && (
                  <MapPin className="h-3.5 w-3.5 text-[#8C2F39]" />
                )}
                {headerBreadcrumb}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail inspector"
            title="Close (Esc)"
            className="inline-flex items-center justify-center rounded-lg border border-transparent p-1.5 text-[#6B6256] transition-colors hover:border-[#E4DCCB] hover:bg-[#FCF9F2] hover:text-[#1F1C18]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div ref={scrollContainerRef} className="flex-1 overflow-y-auto">
          {resolvedChurch && (
            <ChurchInspectorView
              church={resolvedChurch}
              media={churchMedia}
              enrichment={churchEnrichment}
              linkedDiscoveries={churchLinkedDiscoveries}
              activeRouteIds={activeRouteIds}
              onFocusOnMap={onFocusOnMap}
              onJumpToScripture={onJumpToScripture}
              onToggleRoute={onToggleRoute}
              onInspectMedia={(media) =>
                setLightboxState({
                  media,
                  title: resolvedChurch.name,
                  subtitle: `${CHURCH_GROUP_META[resolvedChurch.group].label} · ${resolvedChurch.ancientName}`,
                })
              }
              onOpenDiscovery={(discovery) =>
                navigateCrossLink(
                  { type: 'discovery', id: discovery.id },
                  { lat: discovery.lat, lng: discovery.lng, zoom: 10 },
                )
              }
            />
          )}

          {resolvedDiscovery && (
            <DiscoveryInspectorView
              discovery={resolvedDiscovery}
              media={discoveryMedia}
              enrichment={discoveryEnrichment}
              linkedChurches={discoveryLinkedChurches}
              onFocusOnMap={onFocusOnMap}
              onJumpToScripture={onJumpToScripture}
              onInspectMedia={(media) =>
                setLightboxState({
                  media,
                  title: resolvedDiscovery.title,
                  subtitle: `${DISCOVERY_CATEGORY_META[resolvedDiscovery.category].shortLabel} · ${resolvedDiscovery.dateCreated}`,
                })
              }
              onOpenChurch={(church) =>
                navigateCrossLink(
                  { type: 'church', id: church.id },
                  { lat: church.lat, lng: church.lng, zoom: 9 },
                )
              }
            />
          )}

          {resolvedPlace && (
            <PlaceInspectorView
              place={resolvedPlace}
              parsedVerses={placeParsedVerses}
              linkedChurch={
                placeToChurchId[resolvedPlace.id]
                  ? (CHURCH_BY_ID[placeToChurchId[resolvedPlace.id]] ?? null)
                  : null
              }
              linkedDiscoveries={Array.from(
                new Set(placeToDiscoveryIds[resolvedPlace.id] ?? []),
              )
                .map((id) => DISCOVERY_BY_ID[id])
                .filter((d): d is ArchaeologicalDiscovery => Boolean(d))}
              showAllVerses={showAllPlaceVerses}
              onToggleShowAllVerses={() => setShowAllPlaceVerses((v) => !v)}
              onFocusOnMap={onFocusOnMap}
              onJumpToScripture={onJumpToScripture}
              onOpenChurch={(church) =>
                navigateCrossLink(
                  { type: 'church', id: church.id },
                  { lat: church.lat, lng: church.lng, zoom: 9 },
                )
              }
              onOpenDiscovery={(discovery) =>
                navigateCrossLink(
                  { type: 'discovery', id: discovery.id },
                  { lat: discovery.lat, lng: discovery.lng, zoom: 10 },
                )
              }
            />
          )}
        </div>
      </aside>

      <ImageLightbox
        media={lightboxState?.media ?? null}
        title={lightboxState?.title}
        subtitle={lightboxState?.subtitle}
        onClose={() => setLightboxState(null)}
      />
    </>
  );
};

/* ============================================================================
 * 1. CHURCH INSPECTOR VIEW
 * ========================================================================== */

interface ChurchInspectorViewProps {
  church: Church;
  media?: MediaAsset;
  enrichment?: EntityEnrichment;
  linkedDiscoveries: ArchaeologicalDiscovery[];
  activeRouteIds: string[];
  onFocusOnMap: DetailInspectorProps['onFocusOnMap'];
  onJumpToScripture: DetailInspectorProps['onJumpToScripture'];
  onToggleRoute?: (routeId: string) => void;
  onInspectMedia: (media: MediaAsset) => void;
  onOpenDiscovery: (discovery: ArchaeologicalDiscovery) => void;
}

const ChurchInspectorView: React.FC<ChurchInspectorViewProps> = ({
  church,
  media,
  enrichment,
  linkedDiscoveries,
  activeRouteIds,
  onFocusOnMap,
  onJumpToScripture,
  onToggleRoute,
  onInspectMedia,
  onOpenDiscovery,
}) => {
  const isSevenChurch = church.group === 'seven-churches';
  const groupMeta = CHURCH_GROUP_META[church.group];
  const confidenceMeta = CHURCH_CONFIDENCE_META[church.confidence];
  const primaryPassage = church.scriptureRefs[0];
  const linkedRoutes = church.routeIds
    .map((id) => ROUTE_BY_ID[id])
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <div className="pb-10">
      {/* Header Band */}
      <div
        className={`relative border-b px-5 pt-5 pb-4 ${
          isSevenChurch
            ? 'border-[#E4C77B]/80 bg-gradient-to-b from-[#FBF2DA] via-[#FDF8EB] to-[#FCF9F2]'
            : 'border-[#E4DCCB] bg-gradient-to-b from-[#F6F0E4] to-[#FCF9F2]'
        }`}
      >
        {isSevenChurch && (
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#B8860B] via-[#D9A738] to-[#B8860B]"
          />
        )}

        {/* Badges Row */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {isSevenChurch ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A537] bg-[#F7E7BD] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#7A5404] shadow-[0_1px_2px_rgba(184,134,11,0.16)]">
              <Flame className="h-3.5 w-3.5 text-[#B8860B]" />
              {groupMeta.label}
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide"
              style={{
                backgroundColor: `${groupMeta.color}14`,
                borderColor: `${groupMeta.color}3D`,
                color: groupMeta.color,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: groupMeta.color }}
              />
              {groupMeta.label}
            </span>
          )}

          <span
            title={confidenceMeta.description}
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${confidenceMeta.className}`}
          >
            <ShieldCheck className="h-3 w-3" />
            {confidenceMeta.label}
          </span>
        </div>

        {/* Title & Ancient Name */}
        <h2 className="font-display text-[28px] leading-[1.12] font-semibold tracking-tight text-[#1F1C18]">
          {church.name}
        </h2>
        <p className="mt-1 font-serif italic text-[14.5px] text-[#6B6256]">
          {church.ancientName}
        </p>

        {/* Sub-location & Coordinates */}
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12.5px] text-[#6B6256]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#8C2F39]" />
            <span>
              <strong className="font-medium text-[#1F1C18]">{church.modernName}</strong>
              {church.country && !church.modernName.toLowerCase().includes(church.country.toLowerCase())
                ? `, ${church.country}`
                : ''}
            </span>
          </span>
          <span className="text-[#CFC4B0]">•</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-[#B8860B]" />
            <span>Founded {church.foundedDate}</span>
          </span>
        </div>

        <div className="mt-2.5">
          <CoordinatePill lat={church.lat} lng={church.lng} />
        </div>

        {/* Primary Action Buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onFocusOnMap(church.lat, church.lng, 9)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1F1C18] bg-[#1F1C18] px-3.5 py-2 text-[12.5px] font-medium text-[#FCF9F2] shadow-xs transition-all hover:bg-[#332E27] active:scale-[0.99]"
          >
            <Crosshair className="h-3.5 w-3.5" />
            Center on Map
          </button>

          {primaryPassage && (
            <button
              type="button"
              onClick={() =>
                onJumpToScripture({
                  bookId: primaryPassage.bookId,
                  chapter: primaryPassage.chapter,
                  verse: primaryPassage.verseStart,
                })
              }
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-[12.5px] font-medium transition-all active:scale-[0.99] ${
                isSevenChurch
                  ? 'border-[#C99B2C] bg-[#FDF4DB] text-[#7A5404] hover:bg-[#F9E9BE]'
                  : 'border-[#8C2F39]/35 bg-[#FBF1F2] text-[#8C2F39] hover:bg-[#F6E4E6]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Read Primary Passage</span>
              <span className="opacity-75 text-[11.5px]">({primaryPassage.label})</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content Stack */}
      <div className="px-5 pt-5 space-y-6">
        {/* Hero Photograph Card */}
        {media && (
          <HeroPhotoCard
            media={media}
            title={church.name}
            onInspect={() => onInspectMedia(media)}
          />
        )}

        {/* At-a-Glance Key Facts Placard */}
        {enrichment && enrichment.keyFacts.length > 0 && (
          <KeyFactsPlacard facts={enrichment.keyFacts} accent="gold" />
        )}

        {/* Biblical & Historical Significance */}
        <section>
          <SectionHeading
            icon={<ScrollText className="h-4 w-4" />}
            title="Biblical & Historical Significance"
          />
          <div className="space-y-3 text-[13.75px] leading-[1.68] text-[#2F2A24]">
            <p className="font-serif text-[15px] leading-[1.65] text-[#1F1C18]">
              {church.summary}
            </p>
            <p className="text-[#4B433A]">{church.significance}</p>
          </div>
        </section>

        {/* Geographic & Historical Quick Grid */}
        <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-[#E4DCCB] bg-[#F8F5EE] p-3.5">
          <div>
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#8A7F70]">
              Province
            </div>
            <div className="mt-0.5 text-[13px] font-medium text-[#1F1C18]">
              {church.province}
            </div>
          </div>
          <div>
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#8A7F70]">
              Historical Region
            </div>
            <div className="mt-0.5 text-[13px] font-medium text-[#1F1C18]">
              {church.region}
            </div>
          </div>
          <div>
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#8A7F70]">
              Modern Site
            </div>
            <div className="mt-0.5 text-[13px] font-medium text-[#1F1C18]">
              {formatModernLocationWithCountry(church.modernName, church.country)}
            </div>
          </div>
          <div>
            <div className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#8A7F70]">
              Founded
            </div>
            <div className="mt-0.5 text-[13px] font-medium text-[#1F1C18]">
              {church.foundedDate}
            </div>
          </div>
        </div>

        {/* Revelation Letter Card (Seven Churches of Revelation) */}
        {church.revelationLetter && (() => {
          const revLetter = church.revelationLetter;
          const isNoRebuke = revLetter.critique.toLowerCase().startsWith('none');
          return (
            <section className="overflow-hidden rounded-2xl border border-[#DFC27A] bg-[#FCF7E8] shadow-[0_6px_22px_rgba(184,134,11,0.10)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6CE91] bg-gradient-to-r from-[#F6E6BE] via-[#FAF0D4] to-[#F6E6BE] px-4 py-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#9B6D06]" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#855E06]">
                      Apocalypse of John · Letter to {church.name}
                    </div>
                    <h3 className="font-display text-[19px] leading-tight font-semibold text-[#1F1C18]">
                      Revelation Letter ({revLetter.scriptureRef.label})
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onJumpToScripture({
                      bookId: revLetter.scriptureRef.bookId,
                      chapter: revLetter.scriptureRef.chapter,
                      verse: revLetter.scriptureRef.verseStart,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#B8860B] bg-[#B8860B] px-3 py-1.5 text-[12px] font-semibold text-[#FCF9F2] shadow-xs transition-colors hover:bg-[#9B7008]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Read {revLetter.scriptureRef.label}
                </button>
              </div>

              <div className="p-4 space-y-3.5">
                {/* Christ's Title */}
                <div className="rounded-xl border border-[#E7D39C] bg-[#FCF9F2] px-3.5 py-2.5">
                  <div className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#855E06]">
                    Christ’s Self-Designation
                  </div>
                  <p className="mt-1 font-serif italic text-[14.5px] leading-relaxed text-[#1F1C18]">
                    “{revLetter.christTitle}”
                  </p>
                </div>

                {/* Structured Breakdown Rows */}
                <div className="grid grid-cols-1 gap-2.5">
                  <RevelationRow
                    label="Commendation"
                    accentColor="#0F766E"
                    text={revLetter.commendation}
                  />
                  <RevelationRow
                    label={isNoRebuke ? 'Critique (No Rebuke)' : 'Critique'}
                    accentColor={isNoRebuke ? '#6B6256' : '#8C2F39'}
                    text={revLetter.critique}
                  />
                  <RevelationRow
                    label="Exhortation"
                    accentColor="#B8860B"
                    text={revLetter.exhortation}
                  />
                  <RevelationRow
                    label="Promise to the Conqueror"
                    accentColor="#7C5308"
                    text={revLetter.promise}
                    highlight
                  />
                </div>

                {/* Historical Allusion */}
                <div className="rounded-xl border border-[#E4D5B0] bg-[#F5ECD4]/75 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#7A5404]">
                    <Landmark className="h-3.5 w-3.5" />
                    Historical &amp; Local Allusion
                  </div>
                  <p className="mt-1.5 text-[12.75px] leading-[1.62] text-[#3F372C]">
                    {revLetter.historicalAllusion}
                  </p>
                </div>
              </div>
            </section>
          );
        })()}

        {/* Epistles & Key Figures */}
        {((church.epistlesTo && church.epistlesTo.length > 0) ||
          (church.epistlesFrom && church.epistlesFrom.length > 0) ||
          church.keyFigures.length > 0) && (
          <section>
            <SectionHeading
              icon={<Users className="h-4 w-4" />}
              title="Epistles & Key Figures"
            />
            <div className="space-y-3.5">
              {church.epistlesTo && church.epistlesTo.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#8A7F70] mb-1.5">
                    Epistles Written To
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {church.epistlesTo.map((epistle) => (
                      <span
                        key={epistle}
                        className="inline-flex items-center gap-1 rounded-full border border-[#8C2F39]/25 bg-[#FBF1F2] px-2.5 py-1 text-[12px] font-medium text-[#7A2630]"
                      >
                        <ScrollText className="h-3 w-3 opacity-75" />
                        {epistle}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {church.epistlesFrom && church.epistlesFrom.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#8A7F70] mb-1.5">
                    Epistles Written From
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {church.epistlesFrom.map((epistle) => (
                      <span
                        key={epistle}
                        className="inline-flex items-center gap-1 rounded-full border border-[#B8860B]/30 bg-[#FDF6E3] px-2.5 py-1 text-[12px] font-medium text-[#7A5404]"
                      >
                        <ScrollText className="h-3 w-3 opacity-75" />
                        {epistle}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {church.keyFigures.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.09em] text-[#8A7F70] mb-1.5">
                    Key Biblical &amp; Historical Figures
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {church.keyFigures.map((figure) => (
                      <span
                        key={figure}
                        className="inline-flex items-center rounded-full border border-[#E4DCCB] bg-[#F8F5EE] px-2.5 py-1 text-[12px] font-medium text-[#2F2A24]"
                      >
                        {figure}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Missionary & Historical Routes */}
        {linkedRoutes.length > 0 && (
          <section>
            <SectionHeading
              icon={<RouteIcon className="h-4 w-4" />}
              title="Missionary & Historical Routes"
              count={linkedRoutes.length}
            />
            <div className="space-y-2">
              {linkedRoutes.map((route) => {
                const isActive = activeRouteIds.includes(route.id);
                return (
                  <button
                    key={route.id}
                    type="button"
                    disabled={!onToggleRoute}
                    onClick={() => onToggleRoute?.(route.id)}
                    className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition-all ${
                      isActive
                        ? 'bg-[#FCF9F2] shadow-xs'
                        : 'border-[#E4DCCB] bg-[#F8F5EE] hover:border-[#CBBFA8] hover:bg-[#F5EFE2]'
                    } ${!onToggleRoute ? 'cursor-default' : 'cursor-pointer'}`}
                    style={
                      isActive
                        ? {
                            borderColor: route.color,
                            boxShadow: `0 0 0 1px ${route.color}25`,
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: route.color }}
                        />
                        <div className="min-w-0">
                          <div className="text-[13px] font-semibold text-[#1F1C18] truncate">
                            {route.name}
                          </div>
                          <div className="text-[11.5px] text-[#6B6256]">
                            {route.era} · {route.scriptureRange}
                          </div>
                        </div>
                      </div>

                      {onToggleRoute && (
                        <span
                          className="shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors"
                          style={
                            isActive
                              ? {
                                  backgroundColor: `${route.color}1A`,
                                  color: route.color,
                                }
                              : {
                                  backgroundColor: '#EFE9DC',
                                  color: '#6B6256',
                                }
                          }
                        >
                          {isActive ? (
                            <>
                              <Check className="h-3 w-3" />
                              On Map
                            </>
                          ) : (
                            'Show Route'
                          )}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Linked Archaeological Discoveries */}
        {linkedDiscoveries.length > 0 && (
          <section>
            <SectionHeading
              icon={<Landmark className="h-4 w-4 text-[#0F766E]" />}
              title="Linked Archaeological Discoveries"
              count={linkedDiscoveries.length}
            />
            <div className="space-y-2.5">
              {linkedDiscoveries.map((discovery) => {
                const catMeta = DISCOVERY_CATEGORY_META[discovery.category];
                return (
                  <button
                    key={discovery.id}
                    type="button"
                    onClick={() => onOpenDiscovery(discovery)}
                    className="group w-full text-left rounded-xl border border-[#E4DCCB] bg-[#F8F5EE] p-3.5 transition-all hover:border-[#0F766E]/60 hover:bg-[#F2F8F7] hover:shadow-[0_2px_12px_rgba(15,118,110,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span
                            className="inline-flex items-center rounded-full px-2 py-0.5 text-[10.5px] font-semibold"
                            style={{
                              backgroundColor: `${catMeta.color}16`,
                              color: catMeta.color,
                            }}
                          >
                            {catMeta.shortLabel}
                          </span>
                          <span className="text-[11px] font-medium text-[#8A7F70]">
                            {discovery.dateCreated}
                          </span>
                        </div>
                        <div className="text-[13.5px] font-semibold text-[#1F1C18] group-hover:text-[#0F766E] transition-colors leading-snug">
                          {discovery.title}
                        </div>
                        <p className="mt-1 text-[12px] text-[#6B6256] line-clamp-2 leading-relaxed">
                          {discovery.summary}
                        </p>
                      </div>
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#8A7F70] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0F766E]" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Scripture References */}
        {church.scriptureRefs.length > 0 && (
          <section>
            <SectionHeading
              icon={<BookOpen className="h-4 w-4" />}
              title="Scripture References"
              count={church.scriptureRefs.length}
            />
            <ScriptureRefList
              refs={church.scriptureRefs}
              onJumpToScripture={onJumpToScripture}
            />
          </section>
        )}

        {/* External Sources & Further Reading */}
        {enrichment && enrichment.externalSources.length > 0 && (
          <ExternalSourcesSection sources={enrichment.externalSources} />
        )}
      </div>
    </div>
  );
};

function RevelationRow({
  label,
  accentColor,
  text,
  highlight = false,
}: {
  label: string;
  accentColor: string;
  text: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 ${
        highlight
          ? 'border-[#DFC27A] bg-[#FCF9F2]'
          : 'border-[#ECE2C8] bg-[#FCF9F2]/85'
      }`}
      style={{ borderLeftWidth: '3px', borderLeftColor: accentColor }}
    >
      <div
        className="text-[10.5px] font-bold uppercase tracking-[0.09em]"
        style={{ color: accentColor }}
      >
        {label}
      </div>
      <p className="mt-1 text-[12.75px] leading-[1.58] text-[#2F2A24]">{text}</p>
    </div>
  );
}

/* ============================================================================
 * 2. ARCHAEOLOGICAL DISCOVERY INSPECTOR VIEW
 * ========================================================================== */

interface DiscoveryInspectorViewProps {
  discovery: ArchaeologicalDiscovery;
  media?: MediaAsset;
  enrichment?: EntityEnrichment;
  linkedChurches: Church[];
  onFocusOnMap: DetailInspectorProps['onFocusOnMap'];
  onJumpToScripture: DetailInspectorProps['onJumpToScripture'];
  onInspectMedia: (media: MediaAsset) => void;
  onOpenChurch: (church: Church) => void;
}

const DiscoveryInspectorView: React.FC<DiscoveryInspectorViewProps> = ({
  discovery,
  media,
  enrichment,
  linkedChurches,
  onFocusOnMap,
  onJumpToScripture,
  onInspectMedia,
  onOpenChurch,
}) => {
  const categoryMeta = DISCOVERY_CATEGORY_META[discovery.category];
  const eraMeta = HISTORICAL_ERA_META[discovery.era];
  const confidenceMeta = DISCOVERY_CONFIDENCE_META[discovery.confidence];
  const keyScripture = discovery.scriptureRefs[0];

  return (
    <div className="pb-10">
      {/* Header Band */}
      <div className="relative border-b border-[#E4DCCB] bg-gradient-to-b from-[#EEF5F4] via-[#F7F8F5] to-[#FCF9F2] px-5 pt-5 pb-4">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px]"
          style={{ backgroundColor: categoryMeta.color }}
        />

        {/* Badges Row */}
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide"
            style={{
              backgroundColor: `${categoryMeta.color}16`,
              borderColor: `${categoryMeta.color}42`,
              color: categoryMeta.color,
            }}
          >
            <Landmark className="h-3 w-3" />
            {categoryMeta.shortLabel}
          </span>

          <span
            className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
            style={{
              backgroundColor: `${eraMeta.color}12`,
              borderColor: `${eraMeta.color}36`,
              color: eraMeta.color,
            }}
          >
            {eraMeta.shortLabel}
          </span>

          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${confidenceMeta.className}`}
          >
            <ShieldCheck className="h-3 w-3" />
            {confidenceMeta.label}
          </span>
        </div>

        {/* Title */}
        <h2 className="font-display text-[26px] leading-[1.15] font-semibold tracking-tight text-[#1F1C18]">
          {discovery.title}
        </h2>

        {/* Dating & Discovery Year */}
        <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12.5px] text-[#6B6256]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#0F766E]" />
            <span>
              Dated <strong className="font-medium text-[#1F1C18]">{discovery.dateCreated}</strong>
            </span>
          </span>
          <span className="text-[#CFC4B0]">•</span>
          <span>Discovered {discovery.discoveryYear}</span>
        </div>

        <div className="mt-2.5">
          <CoordinatePill lat={discovery.lat} lng={discovery.lng} />
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onFocusOnMap(discovery.lat, discovery.lng, 10)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#0F766E] bg-[#0F766E] px-3.5 py-2 text-[12.5px] font-medium text-[#FCF9F2] shadow-xs transition-all hover:bg-[#0D625B] active:scale-[0.99]"
          >
            <Crosshair className="h-3.5 w-3.5" />
            Locate on Map
          </button>

          {keyScripture && (
            <button
              type="button"
              onClick={() =>
                onJumpToScripture({
                  bookId: keyScripture.bookId,
                  chapter: keyScripture.chapter,
                  verse: keyScripture.verseStart,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#8C2F39]/35 bg-[#FBF1F2] px-3.5 py-2 text-[12.5px] font-medium text-[#8C2F39] transition-all hover:bg-[#F6E4E6] active:scale-[0.99]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Read Key Scripture</span>
              <span className="opacity-75 text-[11.5px]">({keyScripture.label})</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content Stack */}
      <div className="px-5 pt-5 space-y-6">
        {/* Hero Photograph Card */}
        {media && (
          <HeroPhotoCard
            media={media}
            title={discovery.title}
            onInspect={() => onInspectMedia(media)}
          />
        )}

        {/* At-a-Glance Key Facts Placard */}
        {enrichment && enrichment.keyFacts.length > 0 && (
          <KeyFactsPlacard facts={enrichment.keyFacts} accent="teal" />
        )}

        {/* Concise Overview */}
        <p className="font-serif text-[15px] leading-[1.66] text-[#1F1C18]">
          {discovery.summary}
        </p>

        {/* Visually Elevated Biblical Significance Callout */}
        <section className="relative overflow-hidden rounded-2xl border border-[#B9DDD8] bg-gradient-to-br from-[#EFF7F6] via-[#F5FAF9] to-[#FCF9F2] p-4 shadow-[0_6px_20px_rgba(15,118,110,0.08)]">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1 bg-[#0F766E]"
          />
          <div className="pl-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.11em] text-[#0F766E]">
              <Sparkles className="h-3.5 w-3.5" />
              Why It Matters — Biblical Significance
            </div>
            <p className="mt-2 text-[13.75px] leading-[1.68] text-[#1F1C18]">
              {discovery.biblicalSignificance}
            </p>
          </div>
        </section>

        {/* Structured Field Metadata Card */}
        <section className="rounded-xl border border-[#E4DCCB] bg-[#F8F5EE] overflow-hidden">
          <div className="border-b border-[#E4DCCB] bg-[#F2ECE0]/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B6256]">
            Field &amp; Archival Dossier
          </div>
          <dl className="divide-y divide-[#EAE2D3] text-[13px]">
            <MetadataRow
              label="Site & Modern Location"
              value={
                <>
                  <div className="font-medium text-[#1F1C18]">{discovery.siteName}</div>
                  <div className="text-[12px] text-[#6B6256]">
                    {formatModernLocationWithCountry(
                      discovery.modernLocation,
                      discovery.country,
                    )}
                  </div>
                </>
              }
            />
            <MetadataRow
              label="Discoverer & Year"
              value={
                <>
                  <div className="font-medium text-[#1F1C18]">{discovery.discoverer}</div>
                  <div className="text-[12px] text-[#6B6256]">
                    Excavated / identified: {discovery.discoveryYear}
                  </div>
                </>
              }
            />
            <MetadataRow
              label="Archaeological Date"
              value={
                <>
                  <div className="font-medium text-[#1F1C18]">{discovery.dateCreated}</div>
                  <div className="text-[12px] text-[#6B6256]">
                    {eraMeta.label} ({eraMeta.dateRange})
                  </div>
                </>
              }
            />
            <MetadataRow
              label="Preservation / Museum"
              value={
                <span className="inline-flex items-start gap-1.5 text-[#1F1C18]">
                  <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8A7F70]" />
                  <span>{discovery.currentLocation}</span>
                </span>
              }
            />
            <MetadataRow
              label="Coordinates"
              value={
                <span className="font-mono text-[12px] text-[#4B433A]">
                  {formatCoords(discovery.lat, discovery.lng)}
                </span>
              }
            />
          </dl>
        </section>

        {/* Key Archaeological Findings */}
        {discovery.keyFindings.length > 0 && (
          <section>
            <SectionHeading
              icon={<Layers className="h-4 w-4 text-[#0F766E]" />}
              title="Key Archaeological Findings"
              count={discovery.keyFindings.length}
            />
            <ul className="space-y-2.5">
              {discovery.keyFindings.map((finding, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-[#ECE4D4] bg-[#F8F5EE]/75 px-3.5 py-2.5 text-[13px] leading-[1.6] text-[#2F2A24]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Scholarly Context & Nuance */}
        {discovery.scholarlyNote && (
          <section className="rounded-xl border border-[#DFCFAF] bg-[#F8F1E1] p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#855E06]">
              <Scale className="h-3.5 w-3.5" />
              Scholarly Context &amp; Nuance
            </div>
            <p className="mt-1.5 text-[12.75px] leading-[1.65] text-[#4A4032]">
              {discovery.scholarlyNote}
            </p>
          </section>
        )}

        {/* Associated Biblical Churches */}
        {linkedChurches.length > 0 && (
          <section>
            <SectionHeading
              icon={<ChurchIcon className="h-4 w-4 text-[#B8860B]" />}
              title="Associated Biblical Churches"
              count={linkedChurches.length}
            />
            <div className="space-y-2.5">
              {linkedChurches.map((church) => {
                const isSeven = church.group === 'seven-churches';
                const gMeta = CHURCH_GROUP_META[church.group];
                return (
                  <button
                    key={church.id}
                    type="button"
                    onClick={() => onOpenChurch(church)}
                    className={`group w-full text-left rounded-xl border p-3.5 transition-all ${
                      isSeven
                        ? 'border-[#E4C77B] bg-[#FCF7E8] hover:border-[#B8860B] hover:bg-[#FAF0D4]'
                        : 'border-[#E4DCCB] bg-[#F8F5EE] hover:border-[#B8860B]/60 hover:bg-[#F5EFE2]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span
                            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold"
                            style={
                              isSeven
                                ? { backgroundColor: '#F4DFAA', color: '#7A5404' }
                                : {
                                    backgroundColor: `${gMeta.color}16`,
                                    color: gMeta.color,
                                  }
                            }
                          >
                            {isSeven && <Flame className="h-2.5 w-2.5" />}
                            {gMeta.shortLabel}
                          </span>
                          <span className="text-[11px] text-[#8A7F70]">
                            {church.province} · {church.foundedDate}
                          </span>
                        </div>
                        <div className="text-[14px] font-semibold text-[#1F1C18] group-hover:text-[#855E06] transition-colors">
                          {church.name}
                          <span className="ml-1.5 font-serif italic font-normal text-[12.5px] text-[#6B6256]">
                            {church.ancientName}
                          </span>
                        </div>
                        <p className="mt-1 text-[12px] text-[#6B6256] line-clamp-2 leading-relaxed">
                          {church.summary}
                        </p>
                      </div>
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#8A7F70] transition-transform group-hover:translate-x-0.5 group-hover:text-[#B8860B]" />
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Linked Scripture Passages */}
        {discovery.scriptureRefs.length > 0 && (
          <section>
            <SectionHeading
              icon={<BookOpen className="h-4 w-4" />}
              title="Linked Scripture Passages"
              count={discovery.scriptureRefs.length}
            />
            <ScriptureRefList
              refs={discovery.scriptureRefs}
              onJumpToScripture={onJumpToScripture}
            />
          </section>
        )}

        {/* External Sources & Further Reading */}
        {enrichment && enrichment.externalSources.length > 0 && (
          <ExternalSourcesSection sources={enrichment.externalSources} />
        )}
      </div>
    </div>
  );
};

function MetadataRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[132px_1fr] gap-1 sm:gap-3 px-4 py-2.5">
      <dt className="text-[11.5px] font-semibold text-[#8A7F70]">{label}</dt>
      <dd className="min-w-0 leading-snug">{value}</dd>
    </div>
  );
}

/* ============================================================================
 * 3. GEOCODED BIBLICAL PLACE INSPECTOR VIEW
 * ========================================================================== */

interface PlaceInspectorViewProps {
  place: GeocodedPlace;
  parsedVerses: ParsedOsisVerse[];
  linkedChurch: Church | null;
  linkedDiscoveries: ArchaeologicalDiscovery[];
  showAllVerses: boolean;
  onToggleShowAllVerses: () => void;
  onFocusOnMap: DetailInspectorProps['onFocusOnMap'];
  onJumpToScripture: DetailInspectorProps['onJumpToScripture'];
  onOpenChurch: (church: Church) => void;
  onOpenDiscovery: (discovery: ArchaeologicalDiscovery) => void;
}

const PlaceInspectorView: React.FC<PlaceInspectorViewProps> = ({
  place,
  parsedVerses,
  linkedChurch,
  linkedDiscoveries,
  showAllVerses,
  onToggleShowAllVerses,
  onFocusOnMap,
  onJumpToScripture,
  onOpenChurch,
  onOpenDiscovery,
}) => {
  const confidence = getPlaceConfidenceMeta(place.score);
  const distinctAliases = useMemo(() => {
    const seen = new Set<string>([place.name.trim().toLowerCase()]);
    const result: string[] = [];
    for (const alias of place.aliases ?? []) {
      const normalized = alias.trim().toLowerCase();
      if (!normalized || seen.has(normalized)) continue;
      seen.add(normalized);
      result.push(alias.trim());
    }
    return result;
  }, [place.name, place.aliases]);

  const visibleVerses = showAllVerses ? parsedVerses : parsedVerses.slice(0, 18);
  const hasMoreVerses = parsedVerses.length > 18;

  return (
    <div className="pb-10">
      {/* Header Band */}
      <div className="border-b border-[#E4DCCB] bg-gradient-to-b from-[#F5EFE4] to-[#FCF9F2] px-5 pt-5 pb-4">
        <div className="flex flex-wrap items-center gap-1.5 mb-3">
          {(place.types.length > 0 ? place.types : ['biblical place']).map((type) => (
            <span
              key={type}
              className="inline-flex items-center gap-1 rounded-full border border-[#DFD5C3] bg-[#FCF9F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#6B6256]"
            >
              <Globe2 className="h-3 w-3 text-[#8C2F39]" />
              {formatPlaceType(type)}
            </span>
          ))}
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${confidence.badgeClass}`}
          >
            {confidence.label}
          </span>
        </div>

        <h2 className="font-display text-[28px] leading-[1.12] font-semibold tracking-tight text-[#1F1C18]">
          {place.name}
        </h2>

        {place.modernName && (
          <p className="mt-1 text-[13.5px] text-[#6B6256]">
            Modern identification:{' '}
            <strong className="font-medium text-[#1F1C18]">{place.modernName}</strong>
          </p>
        )}

        <div className="mt-2.5">
          <CoordinatePill lat={place.lat} lng={place.lng} />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onFocusOnMap(place.lat, place.lng, 10)}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#1F1C18] bg-[#1F1C18] px-3.5 py-2 text-[12.5px] font-medium text-[#FCF9F2] shadow-xs transition-all hover:bg-[#332E27] active:scale-[0.99]"
          >
            <Crosshair className="h-3.5 w-3.5" />
            Center on Map
          </button>

          {parsedVerses[0] && (
            <button
              type="button"
              onClick={() =>
                onJumpToScripture({
                  bookId: parsedVerses[0].bookId,
                  chapter: parsedVerses[0].chapter,
                  verse: parsedVerses[0].verse,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#8C2F39]/35 bg-[#FBF1F2] px-3.5 py-2 text-[12.5px] font-medium text-[#8C2F39] transition-all hover:bg-[#F6E4E6]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Read First Mention</span>
              <span className="opacity-75 text-[11.5px]">({parsedVerses[0].label})</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content Stack */}
      <div className="px-5 pt-5 space-y-6">
        {/* Prominent Linked Church & Discovery Banners */}
        {(linkedChurch || linkedDiscoveries.length > 0) && (
          <div className="space-y-2.5">
            {linkedChurch && (
              <button
                type="button"
                onClick={() => onOpenChurch(linkedChurch)}
                className={`group w-full text-left rounded-2xl border p-4 transition-all shadow-xs ${
                  linkedChurch.group === 'seven-churches'
                    ? 'border-[#D9AE43] bg-gradient-to-r from-[#FCF4DD] to-[#FDF9EC] hover:border-[#B8860B]'
                    : 'border-[#DFC6A0] bg-gradient-to-r from-[#FAF3E6] to-[#FCF9F2] hover:border-[#B8860B]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.11em] text-[#855E06]">
                      {linkedChurch.group === 'seven-churches' ? (
                        <Flame className="h-3.5 w-3.5 text-[#B8860B]" />
                      ) : (
                        <ChurchIcon className="h-3.5 w-3.5 text-[#B8860B]" />
                      )}
                      {linkedChurch.group === 'seven-churches'
                        ? 'Seven Churches of Revelation Profile'
                        : 'Featured Biblical Church Profile'}
                    </div>
                    <div className="mt-1 font-display text-[20px] font-semibold text-[#1F1C18] group-hover:text-[#855E06] transition-colors">
                      {linkedChurch.name}
                    </div>
                    <p className="mt-0.5 text-[12.25px] text-[#5C5348] line-clamp-2 leading-relaxed">
                      {linkedChurch.summary}
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#855E06]">
                      Open full church dossier
                      <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </button>
            )}

            {linkedDiscoveries.map((discovery) => (
              <button
                key={discovery.id}
                type="button"
                onClick={() => onOpenDiscovery(discovery)}
                className="group w-full text-left rounded-2xl border border-[#B8DCD7] bg-gradient-to-r from-[#EFF7F6] to-[#F9FCFB] p-4 transition-all hover:border-[#0F766E] shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.11em] text-[#0F766E]">
                      <Landmark className="h-3.5 w-3.5" />
                      Linked Archaeological Discovery ·{' '}
                      {DISCOVERY_CATEGORY_META[discovery.category].shortLabel}
                    </div>
                    <div className="mt-1 font-display text-[19px] font-semibold text-[#1F1C18] group-hover:text-[#0F766E] transition-colors">
                      {discovery.title}
                    </div>
                    <p className="mt-0.5 text-[12.25px] text-[#4E5A58] line-clamp-2 leading-relaxed">
                      {discovery.summary}
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1 text-[12px] font-semibold text-[#0F766E]">
                      Inspect archaeological evidence
                      <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* OpenBible Identification & Geographic Metadata Card */}
        <section className="rounded-xl border border-[#E4DCCB] bg-[#F8F5EE] p-4 space-y-3.5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#8A7F70]">
                Modern Site
              </div>
              <div className="mt-0.5 text-[13px] font-medium text-[#1F1C18]">
                {place.modernName || 'Unidentified'}
              </div>
            </div>
            <div>
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#8A7F70]">
                Scripture Occurrences
              </div>
              <div className="mt-0.5 text-[13px] font-semibold text-[#1F1C18] tabular-nums">
                {place.verseCount.toLocaleString()}{' '}
                <span className="font-normal text-[#6B6256]">
                  {place.verseCount === 1 ? 'verse' : 'verses'}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2.5 border-t border-[#E6DEC9]">
            <div className="flex items-center justify-between gap-2 text-[11.5px]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#6B6256]">
                <Info className="h-3.5 w-3.5 text-[#8A7F70]" />
                OpenBible Identification Confidence
              </span>
              <span className="font-mono text-[12px] font-medium text-[#1F1C18]">
                {place.score.toLocaleString()}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E6DEC9]">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${confidence.pct}%`,
                  backgroundColor: confidence.barColor,
                }}
              />
            </div>
            <p className="mt-1.5 text-[11.5px] text-[#8A7F70]">
              Derived from OpenBible.info scholarly geocoding consensus across ancient maps,
              topography, and literary witnesses.
            </p>
          </div>
        </section>

        {/* Aliases */}
        {distinctAliases.length > 0 && (
          <section>
            <SectionHeading
              icon={<ScrollText className="h-4 w-4 text-[#B8860B]" />}
              title="Ancient & Alternate Names"
              count={distinctAliases.length}
            />
            <div className="flex flex-wrap gap-1.5">
              {distinctAliases.map((alias) => (
                <span
                  key={alias}
                  className="inline-flex items-center rounded-full border border-[#E4DCCB] bg-[#F8F5EE] px-2.5 py-1 text-[12px] text-[#3F372C]"
                >
                  {alias}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Scripture Mentions */}
        <section>
          <SectionHeading
            icon={<BookOpen className="h-4 w-4" />}
            title="Scripture Mentions"
            count={place.verseCount}
            rightSlot={
              place.verseCount > parsedVerses.length ? (
                <span className="text-[11px] text-[#8A7F70]">
                  Showing {visibleVerses.length} of {place.verseCount.toLocaleString()}
                </span>
              ) : undefined
            }
          />

          {parsedVerses.length > 0 ? (
            <>
              <div className="flex flex-wrap gap-1.5">
                {visibleVerses.map((v) => (
                  <button
                    key={v.raw}
                    type="button"
                    onClick={() =>
                      onJumpToScripture({
                        bookId: v.bookId,
                        chapter: v.chapter,
                        verse: v.verse,
                      })
                    }
                    title={`Open ${v.bookName} ${v.chapter}:${v.verse} in Bible Reader`}
                    className="group inline-flex items-center gap-1 rounded-lg border border-[#E4DCCB] bg-[#F8F5EE] px-2.5 py-1.5 text-[12px] font-medium text-[#2F2A24] transition-all hover:border-[#8C2F39]/55 hover:bg-[#FBF1F2] hover:text-[#8C2F39]"
                  >
                    <span>{v.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-45 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>

              {hasMoreVerses && (
                <button
                  type="button"
                  onClick={onToggleShowAllVerses}
                  className="mt-3 inline-flex items-center gap-1 rounded-lg border border-[#DFD5C3] bg-[#FCF9F2] px-3 py-1.5 text-[12px] font-medium text-[#6B6256] transition-colors hover:border-[#B8860B] hover:text-[#1F1C18]"
                >
                  {showAllVerses
                    ? 'Show fewer references'
                    : `Show all ${parsedVerses.length} sample references`}
                </button>
              )}
            </>
          ) : (
            <p className="text-[12.5px] italic text-[#8A7F70]">
              No sample verse references indexed for this site.
            </p>
          )}
        </section>

        {/* Authoritative External Citation (OpenBible.info) */}
        <section>
          <SectionHeading
            icon={<Library className="h-4 w-4 text-[#8C2F39]" />}
            title="External Sources & Further Reading"
            count={1}
          />
          <a
            href={
              place.slug
                ? `https://www.openbible.info/geo/ancient/${place.id}/${place.slug}`
                : `https://www.openbible.info/geo/ancient/${place.id}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-[#E4DCCB] bg-[#F8F5EE] p-3.5 transition-all hover:border-[#8A7F70]/65 hover:bg-[#FCF9F2] hover:shadow-[0_3px_14px_rgba(31,28,24,0.07)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B8860B]/60"
          >
            <div className="flex items-start justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#DDD4C2] bg-[#F4EFE4] px-2 py-0.5 text-[10.5px] font-semibold tracking-wide text-[#5F564A]">
                    <Globe className="h-3 w-3 shrink-0" />
                    Reference
                  </span>
                </div>
                <div className="inline-flex items-center gap-1 text-[13.5px] font-semibold leading-snug text-[#1F1C18] transition-colors group-hover:text-[#8C2F39]">
                  <span>Read More on OpenBible.info</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-75 group-hover:opacity-100" />
                </div>
                <div className="mt-0.5 text-[11.5px] font-medium text-[#7D7263]">
                  OpenBible.info · Bible Geocoding Data
                </div>
                <p className="mt-1.5 text-[12.25px] leading-[1.55] text-[#5C5348]">
                  Inspect ancient place identifications, candidate modern sites, topographic
                  maps, and scholarly verse concordances for {place.name}.
                </p>
              </div>
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#E4DCCB] bg-[#FCF9F2] text-[#8A7F70] transition-colors group-hover:border-[#8C2F39]/35 group-hover:text-[#8C2F39]">
                <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </div>
          </a>
        </section>
      </div>
    </div>
  );
};

export default DetailInspector;
