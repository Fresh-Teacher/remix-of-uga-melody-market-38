import { readFile } from 'node:fs/promises';
import { QueryClient } from '@tanstack/react-query';
import { afterEach, describe, expect, it, vi } from 'vitest';
vi.mock('@tanstack/react-start', () => ({ createIsomorphicFn: () => ({ server: () => ({ client: (fn: unknown) => fn }) }) }));
import { discoveryOptions, homeOptions, uniqueTracks } from '@/lib/music/home';
import { adaptArtist, type RawArtist } from '@/lib/music/types';

afterEach(() => vi.unstubAllGlobals());
function staticFetch() {
  const paths: string[] = [];
  vi.stubGlobal('fetch', async (url: string) => {
    paths.push(url);
    const text = await readFile(`public${url}`, 'utf8');
    return { ok: true, status: 200, json: () => JSON.parse(text) };
  });
  return paths;
}
describe('Homepage catalog discovery', () => {
  it('loads distinct discovery batches with no master index and at most six artist files per batch', async () => {
    const paths = staticFetch(); const client = new QueryClient();
    const first = await client.fetchQuery(discoveryOptions(0));
    expect(paths.filter(path => path.includes('/artists/'))).toHaveLength(6);
    expect(first.tracks.length).toBeGreaterThan(0);
    expect(first.tracks.length).toBeLessThanOrEqual(24);
    const second = await client.fetchQuery(discoveryOptions(1));
    expect(second.tracks.some(track => first.tracks.some(previous => previous.artistId === track.artistId))).toBe(false);
    expect(paths.some(path => path.endsWith('artists-index.json'))).toBe(false);
    expect(first.more).toBe(true);
  });
  it('continues across directory boundaries without skipping artists', async () => {
    staticFetch(); const result = await new QueryClient().fetchQuery(discoveryOptions(16));
    const ids = new Set(result.tracks.map(track => track.artistId));
    const a = JSON.parse(await readFile('public/data/music-catalog/directory/2.json', 'utf8'));
    const b = JSON.parse(await readFile('public/data/music-catalog/directory/3.json', 'utf8'));
    for (const artist of [...a.items.slice(96), ...b.items.slice(0, 2)]) expect(ids.has(artist.id)).toBe(true);
  });
  it('preserves canonical song identifiers and playable URLs in editorial collections', async () => {
    staticFetch(); const home = await new QueryClient().fetchQuery(homeOptions());
    for (const collection of home.collections) {
      expect(collection.tracks.length).toBeGreaterThan(0);
      for (const track of collection.tracks) {
        const raw = JSON.parse(await readFile(`public/data/music-catalog/artists/${track.artistId}.json`, 'utf8')) as RawArtist;
        expect(adaptArtist(track.artistId, raw).tracks.find(song => song.id === track.id)?.audioUrl).toBe(track.audioUrl);
      }
    }
    expect(uniqueTracks([...home.discovery, ...home.discovery])).toHaveLength(home.discovery.length);
  });
});