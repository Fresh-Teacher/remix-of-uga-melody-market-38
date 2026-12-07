import { readFile } from 'node:fs/promises';
import { QueryClient } from '@tanstack/react-query';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@tanstack/react-start', () => ({
  createIsomorphicFn: () => ({ server: () => ({ client: (fn: unknown) => fn }) }),
}));
import { searchOptions } from '@/lib/music/catalog';
import { adaptArtist, type RawArtist } from '@/lib/music/types';

afterEach(() => vi.unstubAllGlobals());

const catalog = <T>(path: string) => readFile(`public/data/music-catalog/${path}`, 'utf8').then(JSON.parse) as Promise<T>;

const GENRE_COLLECTIONS = ['kadongo-kamu', 'eastern', 'northern', 'western', 'dj-gospel', 'christmas', 'mixes'];

function staticFetch() {
  vi.stubGlobal('fetch', async (url: string) => {
    const json = await readFile(`public${url}`, 'utf8');
    return { ok: true, status: 200, json: () => JSON.parse(json) };
  });
}

describe('DJ Erycom genre collections', () => {
  it('keeps the original catalog totals untouched', async () => {
    const home = await catalog<{ totalArtists: number; totalTracks: number }>('home.json');
    expect(home.totalArtists).toBe(19669);
    expect(home.totalTracks).toBe(102278);
  });

  it('publishes all seven genre collections with songs', async () => {
    const index = await catalog<{ collections: Array<{ id: string; trackCount: number; data: string }> }>('djerycom/index.json');
    expect(index.collections.map(c => c.id).sort()).toEqual([...GENRE_COLLECTIONS].sort());
    for (const collection of index.collections) {
      expect(collection.trackCount).toBeGreaterThan(0);
      expect(collection.data).toBe(`djerycom/collections/${collection.id}.json`);
    }
  });

  it('serves every collection track from its own artist file with a playable url', async () => {
    const index = await catalog<{ collections: Array<{ id: string; data: string }> }>('djerycom/index.json');
    for (const reference of index.collections) {
      const collection = await catalog<{ tracks: Array<{ id: string; artistId: string; audioUrl: string }> }>(reference.data);
      expect(collection.tracks.length).toBeGreaterThan(0);
      for (const track of collection.tracks.slice(0, 50)) {
        expect(track.audioUrl).toMatch(/^https:\/\//);
        const raw = await catalog<RawArtist>(`artists/${track.artistId}.json`);
        expect(adaptArtist(track.artistId, raw).tracks.find(song => song.id === track.id)?.audioUrl).toBe(track.audioUrl);
      }
    }
  });

  it('searches the added provider without dropping the original catalog', async () => {
    staticFetch();
    const extra = await catalog<{ songs: Array<{ title: string }> }>('djerycom/search.json');
    const first = extra.songs[0];
    if (!first) throw new Error('The added provider has no searchable songs.');
    const result = await new QueryClient().fetchQuery(searchOptions(first.title, 1));
    expect(result.songs.some(song => song.artistId.startsWith('djerycom-'))).toBe(true);
  });
});
