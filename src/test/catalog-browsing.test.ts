import { readFile } from 'node:fs/promises';
import { QueryClient } from '@tanstack/react-query';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@tanstack/react-start', () => ({
  createIsomorphicFn: () => ({ server: () => ({ client: (fn: unknown) => fn }) }),
}));
import { directoryOptions, searchOptions } from '@/lib/music/catalog';

afterEach(() => vi.unstubAllGlobals());
function staticFetch() {
  vi.stubGlobal('fetch', async (url: string) => {
    const json = await readFile(`public${url}`, 'utf8');
    return { ok: true, status: 200, json: () => JSON.parse(json) };
  });
}

describe('Real catalog browsing', () => {
  it('pages through all 20,040 real artists without loading the master index', async () => {
    staticFetch();
    const client = new QueryClient();
    const first = await client.fetchQuery(directoryOptions('All', 1));
    const last = await client.fetchQuery(directoryOptions('All', 201));
    expect(first.total).toBe(20040);
    expect(first.items).toHaveLength(100);
    expect(last.items).toHaveLength(40);
    expect(first.items[0]?.name).toBe('Sheebah Karungi');
  });
  it('uses separate alphabet pages with different artists', async () => {
    staticFetch();
    const client = new QueryClient();
    const first = await client.fetchQuery(directoryOptions('E', 1));
    const second = await client.fetchQuery(directoryOptions('E', 2));
    expect(first.items).toHaveLength(48);
    expect(second.items).toHaveLength(48);
    expect(first.items.every(artist => artist.name.toLowerCase().startsWith('e'))).toBe(true);
    expect(first.items[0]?.id).not.toBe(second.items[0]?.id);
  });
  it('finds a matching artist even when stored in a later prefix shard', async () => {
    vi.stubGlobal('fetch', async (url: string) => ({ ok: true, status: 200, json: () => {
      if (url.endsWith('search-manifest.json')) return { 'a-ed': { key: 'artists', pages: 2, count: 201 } };
      if (url.endsWith('artists-1.json')) return Array.from({ length: 200 }, (_, i) => ({ id: `ed-${i}`, name: `Ed unrelated ${i}` }));
      if (url.endsWith('artists-2.json')) return [{ id: 'eddy', name: 'Eddy Kenzo' }];
      throw new Error(`Unexpected request ${url}`);
    } }));
    const result = await new QueryClient().fetchQuery(searchOptions('Eddy Kenzo', 1));
    expect(result.artists.map(artist => artist.name)).toEqual(['Eddy Kenzo']);
    expect(result.more).toBe(false);
  });
});