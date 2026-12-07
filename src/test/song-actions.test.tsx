import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import type { MusicTrack } from '@/lib/music/types';

const mocks = vi.hoisted(() => ({ playTrack: vi.fn(), toggle: vi.fn(), navigate: vi.fn(), currentTrack: undefined as MusicTrack | undefined, isPlaying: false, isLoading: false }));
vi.mock('@/components/music/MusicPlayerProvider', () => ({ useMusicPlayer: () => mocks }));
vi.mock('@tanstack/react-router', () => ({
  Link: ({ to, params, children, ...props }: { to: string; params?: Record<string, string>; children: ReactNode; preload?: boolean; className?: string; 'aria-label'?: string }) => {
    const { preload: _preload, ...rest } = props;
    const href = Object.entries(params ?? {}).reduce((path, [key, value]) => path.replace(`$${key}`, value), to);
    return <a {...rest} href={href} onClick={event => { event.preventDefault(); mocks.navigate(href); }}>{children}</a>;
  },
  useRouter: () => ({ invalidate: vi.fn() }),
}));
vi.mock('@/lib/music/home', () => ({ discoveryOptions: vi.fn(), uniqueTracks: (tracks: MusicTrack[]) => tracks }));
import { SongArtwork, TrackRow } from '@/components/music/CatalogUI';
import { QuickPick, HomeCountdown, HomeMix } from '@/components/music/HomeShelves';

const track: MusicTrack = { id: '126840-0', artistId: 'sheebah', artist: 'Sheebah Karungi', title: 'Stress Killer', cover: '', audioUrl: 'https://www.howwe.ug/_fxs_/_upls_/_sngs_/sheebah_karungi-stress_killer.mp3' };
const queue = [track];
afterEach(() => { cleanup(); document.querySelectorAll('iframe').forEach(frame => frame.remove()); vi.clearAllMocks(); mocks.currentTrack = undefined; mocks.isPlaying = false; });

describe('Song navigation and list actions', () => {
  it('opens the song page from its thumbnail without starting audio', () => {
    render(<SongArtwork track={track} />);
    fireEvent.click(screen.getByRole('link', { name: 'Open Stress Killer song page' }));
    expect(mocks.navigate).toHaveBeenCalledWith('/song/sheebah/126840-0');
    expect(mocks.playTrack).not.toHaveBeenCalled();
  });
  for (const [name, node] of [
    ['musician list', <TrackRow track={track} index={0} queue={queue} />],
    ['quick picks', <QuickPick track={track} queue={queue} />],
    ['editorial top 10', <HomeCountdown tracks={queue} />],
  ] as const) {
    it(`plays and pauses the selected song in ${name}`, () => {
      const { rerender } = render(node);
      fireEvent.click(screen.getByRole('button', { name: 'Play Stress Killer' }));
      expect(mocks.playTrack).toHaveBeenCalledWith(track, queue);
      mocks.currentTrack = track; mocks.isPlaying = true;
      rerender(<div>{node}</div>);
      fireEvent.click(screen.getByRole('button', { name: 'Pause Stress Killer' }));
      expect(mocks.toggle).toHaveBeenCalledOnce();
    });
    it(`downloads the selected song without navigating or starting audio in ${name}`, () => {
      render(node);
      fireEvent.click(screen.getByRole('button', { name: 'Download Stress Killer' }));
      expect(document.querySelector('iframe')?.getAttribute('src')).toBe('https://www.howwe.ug/download/song/126840');
      expect(mocks.playTrack).not.toHaveBeenCalled();
      expect(mocks.navigate).not.toHaveBeenCalled();
    });
  }
  it('plays and pauses a Find your sound selection independently of its thumbnail link', () => {
    const collection = { id: 'lugaflow', title: 'Lugaflow', tracks: queue };
    const { rerender } = render(<HomeMix collection={collection} />);
    fireEvent.click(screen.getByRole('button', { name: 'Play Lugaflow' }));
    expect(mocks.playTrack).toHaveBeenCalledWith(track, queue);
    mocks.currentTrack = track; mocks.isPlaying = true;
    rerender(<HomeMix collection={collection} />);
    fireEvent.click(screen.getByRole('button', { name: 'Pause Lugaflow' }));
    expect(mocks.toggle).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole('link', { name: 'Open Lugaflow songs' }));
    expect(mocks.navigate).toHaveBeenCalledWith('/mix/lugaflow');
    expect(mocks.playTrack).toHaveBeenCalledOnce();
  });
});