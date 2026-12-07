import { afterEach, describe, expect, it, vi } from 'vitest';

const runtime = vi.hoisted(() => ({ server: true, request: new Request('https://music.example/search') }));
vi.mock('@tanstack/react-start', () => ({
  createIsomorphicFn: () => ({ server: (server: unknown) => ({ client: (client: unknown) => runtime.server ? server : client }) }),
}));
vi.mock('@tanstack/react-start/server', () => ({ getRequest: () => runtime.request }));

import { readCatalog } from '@/lib/music/catalog';

afterEach(() => { vi.unstubAllGlobals(); vi.resetModules(); });

describe('Catalog request access', () => {
  it('loads a protected catalog during server rendering using the incoming session', async () => {
    runtime.request = new Request('https://music.example/search?q=eddy', {
      headers: { cookie: 'preview=test-session', authorization: 'Bearer test-access', 'x-unrelated': 'do-not-forward' },
    });
    const fetchMock = vi.fn(async (url: URL, options: RequestInit) => {
      const headers = new Headers(options.headers);
      return new Response(JSON.stringify({ totalArtists: 19669 }), {
        status: headers.get('cookie') === 'preview=test-session' ? 200 : 403,
      });
    });
    vi.stubGlobal('fetch', fetchMock);
    await expect(readCatalog('browse.json')).resolves.toEqual({ totalArtists: 19669 });
    const call = fetchMock.mock.calls[0];
    if (!call) throw new Error('Expected catalog request');
    expect(call[0].href).toBe('https://music.example/data/music-catalog/browse.json');
    expect(new Headers(call[1].headers).get('authorization')).toBe('Bearer test-access');
    expect(new Headers(call[1].headers).has('x-unrelated')).toBe(false);
    expect(call[1].redirect).toBe('manual');
  });

  it('rejects paths outside the bundled catalog before sending credentials', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    await expect(readCatalog('../../private.json')).rejects.toMatchObject({ isNotFound: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rejects redirected catalog responses without forwarding credentials to another host', async () => {
    const fetchMock = vi.fn(async () => new Response(null, { status: 302, headers: { location: 'https://other.example/catalog' } }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(readCatalog('browse.json')).rejects.toThrow('The music collection could not be loaded.');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('preserves the missing-music response for absent catalog files', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(null, { status: 404 })));
    await expect(readCatalog('artists/missing.json')).rejects.toMatchObject({ isNotFound: true });
  });

  it('keeps browser reads on the same-origin public path', async () => {
    runtime.server = false;
    const { readCatalog: browserRead } = await import('@/lib/music/catalog');
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ totalArtists: 19669 })));
    vi.stubGlobal('fetch', fetchMock);
    await expect(browserRead('browse.json')).resolves.toEqual({ totalArtists: 19669 });
    expect(fetchMock).toHaveBeenCalledWith('/data/music-catalog/browse.json');
    runtime.server = true;
  });
});