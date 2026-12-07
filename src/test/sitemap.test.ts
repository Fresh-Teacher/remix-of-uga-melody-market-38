import { describe, expect, it } from 'vitest';
import { robotsTxt, sitemapEntries, sitemapXml } from '@/lib/music/sitemap';
import type { HomeData } from '@/lib/music/home';
import type { ArtistSummary, MusicTrack } from '@/lib/music/types';

const ORIGIN = 'https://ugatunes.example';

function track(id: string): MusicTrack {
  return { id, title: `Song ${id}`, artist: 'Artist', artistId: 'artist-one', audioUrl: `https://cdn.howwe.ug/${id}.mp3`, cover: '' };
}
function artist(id: string): ArtistSummary {
  return { id, name: id, sourceSlug: id, trackCount: 1, data: `artists/${id}.json`, imageUrl: '' };
}

const home: HomeData = {
  totalArtists: 2,
  totalTracks: 130,
  featured: [track('f1')],
  quick: [track('q1')],
  countdown: Array.from({ length: 100 }, (_, i) => track(`c${i}`)),
  artists: [artist('sheebah-karungi'), artist('eddy-kenzo')],
  icons: [artist('sheebah-karungi'), artist('ali-juan')],
  collections: [
    { id: 'lugaflow', title: 'Lugaflow', tracks: Array.from({ length: 60 }, (_, i) => track(`l${i}`)) },
    { id: 'gospel', title: 'Gospel', tracks: [track('g1')] },
  ],
  discovery: [track('d1')],
};

describe('Sitemap', () => {
  it('lists the pages that answer directly, on absolute addresses', () => {
    const xml = sitemapXml(ORIGIN, home);
    expect(xml).toContain(`<loc>${ORIGIN}/</loc>`);
    expect(xml).toContain(`<loc>${ORIGIN}/artists?letter=All&amp;page=1</loc>`);
    expect(xml).toContain(`<loc>${ORIGIN}/top-100</loc>`);
    expect(xml).toContain(`<loc>${ORIGIN}/about</loc>`);
    expect(xml).toContain(`<loc>${ORIGIN}/mix/lugaflow</loc>`);
    expect(xml).toContain(`<loc>${ORIGIN}/artist/eddy-kenzo</loc>`);
  });

  it('leaves out the addresses that only redirect', () => {
    const xml = sitemapXml(ORIGIN, home);
    expect(xml).not.toContain(`${ORIGIN}/top10`);
    expect(xml).not.toContain(`${ORIGIN}/eddykenzo`);
    expect(xml).not.toContain(`${ORIGIN}/genres/kadongo-kamu`);
  });

  it('covers every chart and collection page, and stops at the last one', () => {
    const paths = sitemapEntries(home).map(entry => entry.path);
    // 100 countdown songs at 25 per page -> pages 1..4.
    expect(paths).toEqual(expect.arrayContaining(['/top-100?page=2', '/top-100?page=3', '/top-100?page=4']));
    expect(paths).not.toContain('/top-100?page=5');
    // 60 lugaflow songs at 25 per page -> pages 1..3; a one-song gospel mix has no second page.
    expect(paths).toEqual(expect.arrayContaining(['/mix/lugaflow?page=2', '/mix/lugaflow?page=3']));
    expect(paths).not.toContain('/mix/lugaflow?page=4');
    expect(paths).not.toContain('/mix/gospel?page=2');
  });

  it('names each artist once even when it appears in two shelves', () => {
    const xml = sitemapXml(ORIGIN, home);
    expect(xml.match(new RegExp(`${ORIGIN}/artist/sheebah-karungi`, 'g'))).toHaveLength(1);
    expect(xml).toContain(`${ORIGIN}/artist/ali-juan`);
  });

  it('writes no relative addresses when the site address is unknown', () => {
    const xml = sitemapXml('', home);
    expect(xml).not.toContain('<loc>/');
    expect(xml).toContain('<urlset');
  });

  it('keeps the crawler rules and points at the sitemap on this site', () => {
    const robots = robotsTxt(ORIGIN);
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
    expect(robotsTxt('')).not.toContain('Sitemap:');
  });
});
