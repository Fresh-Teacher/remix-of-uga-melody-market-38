import { describe, expect, it } from 'vitest';
import { musicHead, absoluteUrl, shareImage, withOrigin } from '@/lib/music/catalog';

describe('Music page metadata', () => {
  it('points the canonical and the social URL at the same song address', () => {
    const path = '/song/ksheebah-684e5ef72e7eca30/126840-0';
    const head = musicHead('Stress Killer · Sheebah Karungi', 'Listen on UgaTunes.', undefined, path, 'music.song');
    const canonical = head.links[0];

    expect(canonical?.rel).toBe('canonical');
    expect(canonical?.href.endsWith(path)).toBe(true);
    expect(head.meta).toContainEqual({ property: 'og:url', content: canonical?.href });
    expect(head.meta).toContainEqual({ property: 'og:type', content: 'music.song' });
  });

  it('builds an absolute address from the site origin', () => {
    expect(withOrigin('https://ugatunes.example', '/song/a/b')).toBe('https://ugatunes.example/song/a/b');
    expect(withOrigin('https://ugatunes.example/', 'song/a/b')).toBe('https://ugatunes.example/song/a/b');
    expect(withOrigin('', '/song/a/b')).toBe('/song/a/b');
  });

  it('keeps an already absolute URL untouched', () => {
    expect(absoluteUrl('https://ugatunes.example/top-100')).toBe('https://ugatunes.example/top-100');
    expect(absoluteUrl(undefined)).toBeUndefined();
  });

  it('emits artwork tags for real https cover art', () => {
    const cover = 'https://cdn.howwe.ug/_sng_cvrs_/howwe_cover_1785616685.jpg';
    const head = musicHead('Stress Killer', 'Listen on UgaTunes.', shareImage(cover), '/song/a/b');

    expect(head.meta).toContainEqual({ property: 'og:image', content: cover });
    expect(head.meta).toContainEqual({ name: 'twitter:image', content: cover });
  });

  it('rejects placeholder and relative artwork for share previews', () => {
    expect(shareImage('/site-assets/cover.jpg')).toBeUndefined();
    expect(shareImage('https://cdn.howwe.ug/no_cover.jpg')).toBeUndefined();
    expect(shareImage(undefined)).toBeUndefined();

    const head = musicHead('Artist', 'Listen on UgaTunes.', shareImage('/cover.jpg'), '/artist/example');
    expect(head.meta.some(tag => 'property' in tag && tag.property === 'og:image')).toBe(false);
    expect(head.meta.some(tag => 'name' in tag && tag.name === 'twitter:image')).toBe(false);
  });
});
