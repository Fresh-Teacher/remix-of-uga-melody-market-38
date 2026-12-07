import { describe, expect, it } from 'vitest';
import manifest from '@/data/baked-artwork.json';
import batch2 from '../../scripts/music-artwork-batch2-report.json';
import { artworkFallback, resolveArtwork } from '@/lib/music/artwork';

describe('Baked artwork resolution', () => {
  const radio = 'https://raw.githubusercontent.com/Fresh-Teacher/Fresh-Teacher-s-Radio/main/logo.png';
  it('protects Fresh Teacher artwork with a saved asset, not the original host', () => {
    expect(resolveArtwork(radio)).toMatch(/^\/__l5e\/assets-v1\//);
    expect(resolveArtwork(radio)).not.toBe(radio);
  });
  it('resolves all 13,934 saved images to local or sister-site immutable assets', () => {
    expect(Object.keys(manifest)).toHaveLength(13934);
    for (const source of Object.keys(manifest)) expect(resolveArtwork(source)).toMatch(/^(https:\/\/[a-z0-9-]+\.lovable\.app)?\/__l5e\/assets-v1\//);
  });
  it('uses sister-site copies directly and falls back to the original host', () => {
    const src = 'https://cdn.howwe.ug/_arts_/_180_/howwe_1626989678.webp';
    const saved = resolveArtwork(src);
    expect(saved).toMatch(/^https:\/\/uga-tune-trove\.lovable\.app\/__l5e\//);
    expect(artworkFallback(src, saved)).toBe(src);
  });
  it('protects all 250 Batch 2 images including 125 from each provider', () => {
    expect(batch2.results).toHaveLength(250);
    expect(batch2.sourceHosts['cdn.howwe.ug']).toBe(125);
    expect(batch2.sourceHosts['www.djerycom.ug']).toBe(125);
    for (const row of batch2.results) {
      expect(row.status).toBe('baked');
      expect(resolveArtwork(row.url)).toMatch(/^\/__l5e\/assets-v1\//);
    }
  });
  it('leaves unbaked artwork and placeholders unchanged', () => {
    const unbaked = 'https://example.com/unbaked.jpg';
    expect(resolveArtwork(unbaked)).toBe(unbaked);
    expect(resolveArtwork('')).toBe('');
    expect(resolveArtwork('/no_cover.png')).toBe('/no_cover.png');
  });
  it('retries the original only once if a baked asset cannot load', () => {
    expect(artworkFallback(radio, resolveArtwork(radio))).toBe(radio);
    expect(artworkFallback(radio, radio)).toBeUndefined();
    expect(artworkFallback(radio, '/unrelated.webp')).toBeUndefined();
  });
});