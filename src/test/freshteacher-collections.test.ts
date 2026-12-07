import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';

const catalog = <T>(path: string) => readFile(`public/data/music-catalog/${path}`, 'utf8').then(JSON.parse) as Promise<T>;
type Collection = { tracks: Array<{ title: string; audioUrl: string }> };

describe("Fresh Teacher's Radio collections", () => {
  it('separates Binyanyanyanya, School Music and other mixes', async () => {
    const index = await catalog<{ collections: Array<{ id: string; trackCount: number }> }>('freshteacher/index.json');
    expect(index.collections.map(c => c.id)).toEqual(['binyanyanyanya', 'school-music', 'other-mixes']);
    for (const c of index.collections) expect(c.trackCount).toBeGreaterThan(0);
  });

  it('lists each audio file only once and plays from the repository', async () => {
    const urls: string[] = [];
    for (const id of ['binyanyanyanya', 'school-music', 'other-mixes']) {
      const c = await catalog<Collection>(`freshteacher/collections/${id}.json`);
      for (const t of c.tracks) {
        expect(t.audioUrl).toMatch(/^https:\/\/raw\.githubusercontent\.com\/Fresh-Teacher\//);
        urls.push(t.audioUrl);
      }
    }
    expect(new Set(urls).size).toBe(urls.length);
  });

  it('files Binyanyanyanya mixes only under Binyanyanyanya', async () => {
    const school = await catalog<Collection>('freshteacher/collections/school-music.json');
    const other = await catalog<Collection>('freshteacher/collections/other-mixes.json');
    for (const t of [...school.tracks, ...other.tracks]) expect(t.title).not.toMatch(/BINYANYA|EKINYANYANYA/i);
  });
});
