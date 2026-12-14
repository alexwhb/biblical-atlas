import type {
  BibleBookContent,
  BookGeoIndex,
  GeocodedPlace,
} from '../types/atlas';

export interface GeocodedPlacesStore {
  places: GeocodedPlace[];
  byId: Record<string, GeocodedPlace>;
}

const DATA_ROOT = '/data';

const bibleBookCache = new Map<string, Promise<BibleBookContent>>();
const bibleBookResolved = new Map<string, BibleBookContent>();

const bookGeoCache = new Map<string, Promise<BookGeoIndex>>();
const bookGeoResolved = new Map<string, BookGeoIndex>();

let placesStorePromise: Promise<GeocodedPlacesStore> | null = null;
let placesStoreResolved: GeocodedPlacesStore | null = null;

function sanitizeBookId(bookId: string): string {
  const cleaned = bookId.trim().toLowerCase();
  if (!cleaned || !/^[a-z0-9-]+$/.test(cleaned)) {
    throw new Error(`Invalid Bible book ID: "${bookId}"`);
  }
  return cleaned;
}

async function fetchJson<T>(url: string, label: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: 'application/json' },
    });
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    throw new Error(`Network error loading ${label} (${url}): ${detail}`);
  }

  if (!response.ok) {
    throw new Error(
      `Failed to load ${label} (${url}): HTTP ${response.status} ${response.statusText}`,
    );
  }

  try {
    return (await response.json()) as T;
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    throw new Error(`Invalid JSON in ${label} (${url}): ${detail}`);
  }
}

/**
 * Fetches `/data/bible/${bookId}.json` with an in-memory Promise cache
 * that deduplicates concurrent requests. Failed requests are evicted from
 * the cache so subsequent retries can succeed.
 */
export function loadBibleBook(bookId: string): Promise<BibleBookContent> {
  const safeId = sanitizeBookId(bookId);
  const existing = bibleBookCache.get(safeId);
  if (existing) {
    return existing;
  }

  const url = `${DATA_ROOT}/bible/${safeId}.json`;
  const promise = fetchJson<BibleBookContent>(url, `Bible book "${safeId}"`)
    .then((data) => {
      if (!data || typeof data !== 'object' || !data.chapters || typeof data.chapters !== 'object') {
        throw new Error(`Malformed Bible book payload for "${safeId}"`);
      }
      bibleBookResolved.set(safeId, data);
      return data;
    })
    .catch((err) => {
      bibleBookCache.delete(safeId);
      throw err;
    });

  bibleBookCache.set(safeId, promise);
  return promise;
}

/**
 * Fetches `/data/geo/places.json` once and caches both the full array and an
 * `id -> GeocodedPlace` lookup map. If loading fails, evicts the cached promise,
 * logs a warning, and gracefully returns an empty store so the app stays usable.
 */
export function loadAllGeocodedPlaces(): Promise<GeocodedPlacesStore> {
  if (placesStorePromise) {
    return placesStorePromise;
  }

  const url = `${DATA_ROOT}/geo/places.json`;
  placesStorePromise = fetchJson<GeocodedPlace[]>(url, 'geocoded places')
    .then((raw) => {
      const places = Array.isArray(raw) ? raw : [];
      const byId: Record<string, GeocodedPlace> = {};
      for (let i = 0; i < places.length; i += 1) {
        const place = places[i];
        if (place && typeof place.id === 'string') {
          byId[place.id] = place;
        }
      }
      const store: GeocodedPlacesStore = { places, byId };
      placesStoreResolved = store;
      return store;
    })
    .catch((err) => {
      placesStorePromise = null;
      console.warn(
        '[dataLoader] Unable to load geocoded places; continuing with empty geo dataset.',
        err,
      );
      return { places: [], byId: {} };
    });

  return placesStorePromise;
}

/**
 * Fetches `/data/geo/by-book/${bookId}.json` with an in-memory Promise cache
 * that deduplicates concurrent requests. If a book's geo index fails to load,
 * evicts the cache entry, logs a warning, and gracefully resolves to `{}` so
 * Scripture reading continues without interruption.
 */
export function loadBookGeoIndex(bookId: string): Promise<BookGeoIndex> {
  let safeId: string;
  try {
    safeId = sanitizeBookId(bookId);
  } catch (err) {
    console.warn('[dataLoader] Invalid bookId passed to loadBookGeoIndex:', err);
    return Promise.resolve({});
  }

  const existing = bookGeoCache.get(safeId);
  if (existing) {
    return existing;
  }

  const url = `${DATA_ROOT}/geo/by-book/${safeId}.json`;
  const promise = fetchJson<BookGeoIndex>(url, `geo index for "${safeId}"`)
    .then((data) => {
      const index: BookGeoIndex = data && typeof data === 'object' ? data : {};
      bookGeoResolved.set(safeId, index);
      return index;
    })
    .catch((err) => {
      bookGeoCache.delete(safeId);
      console.warn(
        `[dataLoader] Unable to load geo index for "${safeId}"; continuing without verse tags.`,
        err,
      );
      return {};
    });

  bookGeoCache.set(safeId, promise);
  return promise;
}

/** Synchronous cache getter for an already-loaded Bible book (if available). */
export function getCachedBibleBook(bookId: string): BibleBookContent | undefined {
  return bibleBookResolved.get(bookId.trim().toLowerCase());
}

/** Synchronous cache getter for an already-loaded per-book geo index (if available). */
export function getCachedBookGeoIndex(bookId: string): BookGeoIndex | undefined {
  return bookGeoResolved.get(bookId.trim().toLowerCase());
}

/** Synchronous cache getter for already-loaded geocoded places (if available). */
export function getCachedGeocodedPlaces(): GeocodedPlacesStore | null {
  return placesStoreResolved;
}

/** Fire-and-forget warm-up helper for preloading a book and its geo index in the background. */
export function prefetchBookBundle(bookId: string): void {
  void loadBibleBook(bookId).catch(() => {
    // Prefetch errors are non-fatal; explicit loads will retry and surface errors.
  });
  void loadBookGeoIndex(bookId);
}

/** Clears all in-memory caches (primarily useful in unit tests). */
export function clearDataLoaderCache(): void {
  bibleBookCache.clear();
  bibleBookResolved.clear();
  bookGeoCache.clear();
  bookGeoResolved.clear();
  placesStorePromise = null;
  placesStoreResolved = null;
}
