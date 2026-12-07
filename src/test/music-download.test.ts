import { describe, expect, it } from 'vitest';
import { songDownloadUrl } from '@/lib/music/download';

const track = { id: '126840-0', audioUrl: 'https://www.howwe.ug/_fxs_/_upls_/_sngs_/sheebah_karungi-stress_killer.mp3' };

describe('Music downloads', () => {
  it('uses the catalog source download endpoint for the selected song', () => {
    expect(songDownloadUrl(track)).toBe('https://www.howwe.ug/download/song/126840');
  });
  it('uses the source song ID rather than its position in the artist list', () => {
    expect(songDownloadUrl({ ...track, id: '123910-1' })).toBe('https://www.howwe.ug/download/song/123910');
  });
  it('disables downloads when there is no audio', () => {
    expect(songDownloadUrl({ ...track, audioUrl: '' })).toBeUndefined();
  });
  it('does not invent download links for unrecognised sources or IDs', () => {
    expect(songDownloadUrl({ ...track, audioUrl: 'https://example.com/audio.mp3' })).toBeUndefined();
    expect(songDownloadUrl({ ...track, id: 'missing' })).toBeUndefined();
  });
});

describe('Fresh Teacher downloads', () => {
  it('downloads Fresh Teacher mixes straight from the GitHub file', () => {
    const audioUrl = 'https://raw.githubusercontent.com/Fresh-Teacher/Fresh-Teacher-s-Radio/main/MIX.mp3';
    expect(songDownloadUrl({ id: 'ft1-0', audioUrl })).toBe(audioUrl);
  });
});
