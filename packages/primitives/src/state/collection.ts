/** Shared delivery vocabulary; components expose only modes they implement. */
export type CollectionMode = 'all' | 'paginated' | 'virtual';

/** Component identities are opaque, unique nonblank strings. Never trim the stored key. */
export function isCollectionKey(key: unknown): key is string {
  return typeof key === 'string' && key.trim().length > 0;
}

/** Validate and return the canonical key extractor. */
export function collectionGetKey<T>(options: { getKey: (item: T) => string }): (item: T) => string {
  if (typeof options.getKey !== 'function') throw new TypeError('Collections require a getKey function.');
  return options.getKey;
}
