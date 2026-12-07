import manifest from '@/data/baked-artwork.json';

interface AssetPointer { url: string }
const pointers = import.meta.glob<AssetPointer>('../../assets/music-artwork/*.asset.json', { eager: true, import: 'default' });
const entries: Record<string, string> = manifest;

/** Prefer our immutable copy; untouched URLs continue to work during partial baking. */
export function resolveArtwork(source: string): string {
  const pointer = entries[source];
  if (pointer?.startsWith('https://')) return pointer;
  return pointer ? pointers[`../../assets/music-artwork/${pointer}`]?.url ?? source : source;
}

/** A storage outage can still use the original image, then the existing placeholder. */
export function artworkFallback(source: string, current: string): string | undefined {
  return current !== source && resolveArtwork(source) === current ? source : undefined;
}