import { act, cleanup, fireEvent, renderHook, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MusicPlayerProvider, GlobalMusicPlayer, useMusicPlayer, volumeLevel, type MusicTrack } from '@/components/music/MusicPlayerProvider';

vi.mock('@tanstack/react-router', () => ({ Link: ({ children }: { children: React.ReactNode }) => <span>{children}</span> }));

const first: MusicTrack = { id: '1', artistId: 'artist', artist: 'Artist', title: 'First', audioUrl: '/first.mp3', cover: '' };
const second: MusicTrack = { ...first, id: '2', title: 'Second', audioUrl: '/second.mp3' };
const third: MusicTrack = { ...first, id: '3', title: 'Third', audioUrl: '/third.mp3' };
const tracks = [first, second, third];
function PlayerHarness() {
 const p = useMusicPlayer();
 return <><button onClick={() => p.playTrack(first, tracks)}>Start test track</button><GlobalMusicPlayer /></>;
}
function setup() {
 const hook = renderHook(() => useMusicPlayer(), { wrapper: MusicPlayerProvider });
 const audio = document.querySelector('audio');
 if (!audio) throw new Error('Audio element missing');
 Object.defineProperty(audio, 'duration', { configurable: true, value: 180 });
 Object.defineProperty(audio, 'readyState', { configurable: true, value: 4 });
 return { ...hook, audio };
}
function playMock(this: HTMLMediaElement) {
 Object.defineProperty(this, 'paused', { configurable: true, value: false });
 this.dispatchEvent(new Event('play'));
 return Promise.resolve();
}
beforeEach(() => {
 vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(playMock);
 vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function (this: HTMLMediaElement) {
  Object.defineProperty(this, 'paused', { configurable: true, value: true });
  this.dispatchEvent(new Event('pause'));
 });
 vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(function (this: HTMLMediaElement) { this.currentTime = 0; });
});
afterEach(async () => { await act(async () => {}); cleanup(); vi.restoreAllMocks(); });

describe('Shared music player', () => {
 it('tracks actual downloaded audio ranges without filling unbuffered gaps', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  Object.defineProperty(audio, 'buffered', { configurable: true, value: {
   length: 2, start: (i: number) => i === 0 ? 0 : 90, end: (i: number) => i === 0 ? 45 : 120,
  } });
  fireEvent.progress(audio);
  expect(result.current.buffered).toEqual([{ start: 0, end: 45 }, { start: 90, end: 120 }]);
  Object.defineProperty(audio, 'buffered', { configurable: true, value: { length: 1, start: () => 0, end: () => 180 } });
  fireEvent.progress(audio);
  expect(result.current.buffered).toEqual([{ start: 0, end: 180 }]);
 });
 it('clears downloaded ranges when switching songs and closing the player', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  Object.defineProperty(audio, 'buffered', { configurable: true, value: { length: 1, start: () => 0, end: () => 60 } });
  fireEvent.progress(audio);
  expect(result.current.buffered).toEqual([{ start: 0, end: 60 }]);
  await act(async () => result.current.next());
  expect(result.current.buffered).toEqual([]);
  fireEvent.progress(audio);
  await act(async () => result.current.close());
  expect(result.current.buffered).toEqual([]);
 });
 it('waits for a finite duration before reporting downloaded ranges', async () => {
  const { result, audio } = setup();
  Object.defineProperty(audio, 'buffered', { configurable: true, value: { length: 1, start: () => 0, end: () => 60 } });
  Object.defineProperty(audio, 'duration', { configurable: true, value: NaN });
  fireEvent.progress(audio);
  expect(result.current.buffered).toEqual([]);
  Object.defineProperty(audio, 'duration', { configurable: true, value: 180 });
  fireEvent.loadedMetadata(audio);
  expect(result.current.buffered).toEqual([{ start: 0, end: 60 }]);
 });
 it('keeps the audio source and playback position when collapsed and restored', async () => {
  render(<MusicPlayerProvider><PlayerHarness /></MusicPlayerProvider>);
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Start test track' })));
  const audio = document.querySelector('audio');
  if (!audio) throw new Error('Audio missing');
  audio.currentTime = 23;
  const playCalls = vi.mocked(audio.play).mock.calls.length;
  fireEvent.click(screen.getByRole('button', { name: 'Minimise player' }));
  expect(audio.paused).toBe(false);
  expect(audio.getAttribute('src')).toBe('/first.mp3');
  fireEvent.click(screen.getByRole('button', { name: 'Expand music player' }));
  expect(audio.currentTime).toBe(23);
  expect(audio.play).toHaveBeenCalledTimes(playCalls);
 });
 it('keeps pause and next working after restoring the minimised player', async () => {
  render(<MusicPlayerProvider><PlayerHarness /></MusicPlayerProvider>);
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Start test track' })));
  const audio = document.querySelector('audio');
  if (!audio) throw new Error('Audio missing');
  fireEvent.click(screen.getByRole('button', { name: 'Minimise player' }));
  fireEvent.click(screen.getByRole('button', { name: 'Expand music player' }));
  await act(async () => fireEvent.click(screen.getByRole('button', { name: /^Pause$/ })));
  expect(audio.paused).toBe(true);
  await act(async () => fireEvent.click(screen.getByRole('button', { name: /^Play$/ })));
  expect(audio.paused).toBe(false);
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Next song' })));
  expect(audio.getAttribute('src')).toBe('/second.mp3');
  expect(audio.paused).toBe(false);
  fireEvent.click(screen.getByRole('button', { name: 'Minimise player' }));
  expect(screen.queryByRole('dialog')).toBeNull();
 });
 it('minimises with Escape without stopping or resetting audio', async () => {
  render(<MusicPlayerProvider><PlayerHarness /></MusicPlayerProvider>);
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Start test track' })));
  const audio = document.querySelector('audio');
  if (!audio) throw new Error('Audio missing');
  audio.currentTime = 31;
  const playCalls = vi.mocked(audio.play).mock.calls.length;
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
  expect(audio.paused).toBe(false);
  expect(audio.currentTime).toBe(31);
  expect(audio.play).toHaveBeenCalledTimes(playCalls);
  expect(screen.queryByRole('dialog')).toBeNull();
 });
 it('opens volume adjustment without muting and sets the requested percentage', async () => {
  render(<MusicPlayerProvider><PlayerHarness /></MusicPlayerProvider>);
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Start test track' })));
  const audio = document.querySelector('audio');
  if (!audio) throw new Error('Audio missing');
  fireEvent.click(screen.getByRole('button', { name: 'Adjust volume' }));
  expect(audio.volume).toBe(1);
  fireEvent.change(screen.getByRole('slider', { name: 'Volume' }), { target: { value: '35' } });
  expect(audio.volume).toBeCloseTo(.1225);
  expect(audio.paused).toBe(false);
  fireEvent.change(screen.getByRole('slider', { name: 'Volume' }), { target: { value: '0' } });
  expect(audio.volume).toBe(0);
 });
 it('uses three loudness bars at 100 percent', () => { expect(volumeLevel(1)).toBe(3); });
 it('uses two loudness bars above 50 and below 100 percent', () => {
  expect(volumeLevel(.51)).toBe(2); expect(volumeLevel(.9)).toBe(2); expect(volumeLevel(.99)).toBe(2);
 });
 it('uses one loudness bar for audible volume up to 50 percent', () => {
  expect(volumeLevel(.01)).toBe(1); expect(volumeLevel(.1)).toBe(1); expect(volumeLevel(.5)).toBe(1);
 });
 it('uses the muted level at zero percent', () => { expect(volumeLevel(0)).toBe(0); });
 it('reports loading until playback starts, and buffering until playback resumes', async () => {
  const { result, audio } = setup();
  Object.defineProperty(audio, 'readyState', { configurable: true, value: 2 });
  await act(async () => result.current.playTrack(first, tracks));
  expect(result.current.isLoading).toBe(true);
  Object.defineProperty(audio, 'readyState', { configurable: true, value: 4 });
  fireEvent.playing(audio);
  expect(result.current.isLoading).toBe(false);
  fireEvent.waiting(audio);
  expect(result.current.isLoading).toBe(true);
  fireEvent.playing(audio);
  expect(result.current.isLoading).toBe(false);
 });
 it('stops audio, releases the source, and clears the player when closed', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  await act(async () => result.current.close());
  expect(audio.paused).toBe(true);
  expect(audio.hasAttribute('src')).toBe(false);
  expect(result.current.currentTrack).toBeUndefined();
  expect(result.current.queue).toEqual([]);
  expect(result.current.isLoading).toBe(false);
  fireEvent.playing(audio);
  expect(result.current.isPlaying).toBe(false);
 });
 it('pauses and resumes without restarting the song', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first));
  audio.currentTime = 25;
  await act(async () => result.current.toggle());
  expect(audio.paused).toBe(true);
  expect(result.current.isPlaying).toBe(false);
  await act(async () => result.current.toggle());
  expect(audio.paused).toBe(false);
  expect(audio.currentTime).toBe(25);
 });
 it('can cancel loading before playback starts', async () => {
  const { result, audio } = setup();
  Object.defineProperty(audio, 'readyState', { configurable: true, value: 2 });
  vi.mocked(audio.play).mockImplementationOnce(() => new Promise(() => {}));
  await act(async () => result.current.playTrack(first));
  expect(result.current.isLoading).toBe(true);
  await act(async () => result.current.toggle());
  expect(result.current.isLoading).toBe(false);
  expect(audio.paused).toBe(true);
  fireEvent.waiting(audio);
  expect(result.current.isLoading).toBe(false);
 });
 it.each([3, 4])('resumes ready audio at readyState %s without flashing loading', async readyState => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first));
  audio.currentTime = 25;
  fireEvent.timeUpdate(audio);
  act(() => result.current.toggle());
  Object.defineProperty(audio, 'readyState', { configurable: true, value: readyState });
  vi.mocked(audio.play).mockImplementationOnce(() => new Promise(() => {}));
  act(() => result.current.toggle());
  expect(result.current.isLoading).toBe(false);
  expect(audio.currentTime).toBe(25);
  fireEvent.waiting(audio);
  expect(result.current.isLoading).toBe(true);
  fireEvent.playing(audio);
  expect(result.current.isLoading).toBe(false);
 });
 it('shows loading when resumed audio has insufficient buffered data', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first));
  act(() => result.current.toggle());
  Object.defineProperty(audio, 'readyState', { configurable: true, value: 2 });
  vi.mocked(audio.play).mockImplementationOnce(() => new Promise(() => {}));
  act(() => result.current.toggle());
  expect(result.current.isLoading).toBe(true);
  Object.defineProperty(audio, 'readyState', { configurable: true, value: 3 });
  fireEvent.playing(audio);
  expect(result.current.isLoading).toBe(false);
 });
 it('only indicates waiting during a seek when buffered data is insufficient', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first));
  fireEvent.seeking(audio);
  expect(result.current.isLoading).toBe(false);
  Object.defineProperty(audio, 'readyState', { configurable: true, value: 2 });
  fireEvent.seeking(audio);
  expect(result.current.isLoading).toBe(true);
  Object.defineProperty(audio, 'readyState', { configurable: true, value: 3 });
  fireEvent.seeked(audio);
  expect(result.current.isLoading).toBe(false);
 });
 it('advances in queue order, and manual next wraps at the end', async () => {
  const { result } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  await act(async () => result.current.next());
  expect(result.current.currentTrack).toEqual(second);
  await act(async () => result.current.next());
  expect(result.current.currentTrack).toEqual(third);
  await act(async () => result.current.next());
  expect(result.current.currentTrack).toEqual(first);
 });
 it('previous goes back near the start, but restarts after three seconds', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(second, tracks));
  fireEvent.loadedMetadata(audio);
  audio.currentTime = 4;
  await act(async () => result.current.previous());
  expect(result.current.currentTrack).toEqual(second);
  expect(audio.currentTime).toBe(0);
  await act(async () => result.current.previous());
  expect(result.current.currentTrack).toEqual(first);
 });
 it('shuffle visits each song without immediately repeating, and previous follows playback history', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(.99);
  const { result } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  await act(async () => result.current.setShuffle(true));
  await act(async () => result.current.next());
  expect(result.current.currentTrack).toEqual(second);
  await act(async () => result.current.next());
  expect(result.current.currentTrack).toEqual(third);
  await act(async () => result.current.previous());
  expect(result.current.currentTrack).toEqual(second);
 });
 it('loop replays the same song on end, and turning it off advances', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  await act(async () => result.current.setRepeat(true));
  audio.currentTime = 180;
  await act(async () => { fireEvent.ended(audio); });
  expect(result.current.currentTrack).toEqual(first);
  expect(audio.currentTime).toBe(0);
  expect(result.current.isPlaying).toBe(true);
  await act(async () => result.current.setRepeat(false));
  await act(async () => { fireEvent.ended(audio); });
  expect(result.current.currentTrack).toEqual(second);
  expect(result.current.isPlaying).toBe(true);
  expect(audio.paused).toBe(false);
 });
 it('automatically plays the next song in queue order by default', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  expect(result.current.repeat).toBe(false);
  audio.currentTime = 180;
  expect(result.current.nextTrack).toEqual(second);
  await act(async () => fireEvent.ended(audio));
  expect(result.current.currentTrack).toEqual(second);
  expect(result.current.nextTrack).toEqual(third);
  expect(audio.getAttribute('src')).toBe('/second.mp3');
  expect(result.current.isPlaying).toBe(true);
  expect(result.current.isLoading).toBe(false);
  expect(audio.paused).toBe(false);
 });
 it('stops naturally at the end of the queue with repeat off', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(third, tracks));
  fireEvent.ended(audio);
  expect(result.current.currentTrack).toEqual(third);
  expect(result.current.isPlaying).toBe(false);
  expect(result.current.isLoading).toBe(false);
 });
 it('shuffle automatically follows the previewed random order without repeating songs', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  await act(async () => result.current.setShuffle(true));
  expect(result.current.nextTrack).toEqual(third);
  await act(async () => fireEvent.ended(audio));
  expect(result.current.currentTrack).toEqual(third);
  expect(result.current.nextTrack).toEqual(second);
  expect(result.current.isPlaying).toBe(true);
  await act(async () => fireEvent.ended(audio));
  expect(result.current.currentTrack).toEqual(second);
  expect(result.current.nextTrack).toBeUndefined();
  await act(async () => fireEvent.ended(audio));
  expect(result.current.currentTrack).toEqual(second);
  expect(result.current.isPlaying).toBe(false);
 });
 it('shuffle manual next matches the preview and previous restores the played path', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const { result } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  await act(async () => result.current.setShuffle(true));
  expect(result.current.nextTrack).toEqual(third);
  await act(async () => result.current.next());
  expect(result.current.currentTrack).toEqual(third);
  await act(async () => result.current.previous());
  expect(result.current.currentTrack).toEqual(first);
  expect(result.current.nextTrack).toEqual(third);
  await act(async () => result.current.next());
  expect(result.current.currentTrack).toEqual(third);
  expect(result.current.nextTrack).toEqual(second);
 });
 it('disabling shuffle restores sequential next-song playback', async () => {
  vi.spyOn(Math, 'random').mockReturnValue(0);
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  await act(async () => result.current.setShuffle(true));
  expect(result.current.nextTrack).toEqual(third);
  await act(async () => result.current.setShuffle(false));
  expect(result.current.nextTrack).toEqual(second);
  await act(async () => fireEvent.ended(audio));
  expect(result.current.currentTrack).toEqual(second);
 });
 it('reordered songs play in the chosen order without restarting the current audio', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  audio.currentTime = 25;
  const playCalls = vi.mocked(audio.play).mock.calls.length;
  await act(async () => result.current.moveQueueTrack(2, 1));
  expect(result.current.queue).toEqual([first, third, second]);
  expect(result.current.currentTrack).toEqual(first);
  expect(result.current.nextTrack).toEqual(third);
  expect(audio.currentTime).toBe(25);
  expect(audio.play).toHaveBeenCalledTimes(playCalls);
  expect(audio.paused).toBe(false);
  await act(async () => fireEvent.ended(audio));
  expect(result.current.currentTrack).toEqual(third);
  await act(async () => fireEvent.ended(audio));
  expect(result.current.currentTrack).toEqual(second);
 });
 it('moving the playing song remaps its position without changing the source or time', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(second, tracks));
  audio.currentTime = 40;
  await act(async () => result.current.moveQueueTrack(1, 0));
  expect(result.current.queue).toEqual([second, first, third]);
  expect(result.current.currentIndex).toBe(0);
  expect(result.current.currentTrack).toEqual(second);
  expect(result.current.nextTrack).toEqual(first);
  expect(audio.getAttribute('src')).toBe('/second.mp3');
  expect(audio.currentTime).toBe(40);
 });
 it('reordering turns shuffle off to honor the chosen queue order', async () => {
  const { result } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  await act(async () => result.current.setShuffle(true));
  await act(async () => result.current.moveQueueTrack(2, 1));
  expect(result.current.shuffle).toBe(false);
  expect(result.current.nextTrack).toEqual(third);
 });
 it('ignores invalid queue moves', async () => {
  const { result } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  for (const [from, to] of [[-1, 0], [0, 3], [NaN, 1], [1, .5]]) {
   if (from === undefined || to === undefined) continue;
   await act(async () => result.current.moveQueueTrack(from, to));
  }
  expect(result.current.queue).toEqual(tracks);
  expect(result.current.currentIndex).toBe(0);
 });
 it('labels the row below the controls with the next song', async () => {
  render(<MusicPlayerProvider><PlayerHarness /></MusicPlayerProvider>);
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Start test track' })));
  const row = screen.getByRole('region', { name: 'Next song' });
  expect(row.textContent).toContain('Up Next');
  expect(row.textContent).toContain('Second');
 });
 it('queue arrow controls reorder the actual next song', async () => {
  render(<MusicPlayerProvider><PlayerHarness /></MusicPlayerProvider>);
  await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Start test track' })));
  fireEvent.click(screen.getByRole('button', { name: /^Queue$/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Move Third up' }));
  const audio = document.querySelector('audio');
  if (!audio) throw new Error('Audio missing');
  await act(async () => fireEvent.ended(audio));
  expect(audio.getAttribute('src')).toBe('/third.mp3');
 });
 it('one-song queues stop after completion without shuffle or repeat', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first));
  expect(result.current.nextTrack).toBeUndefined();
  await act(async () => fireEvent.ended(audio));
  expect(result.current.currentTrack).toEqual(first);
  expect(audio.paused).toBe(true);
 });
 it('appended songs remain available during shuffled automatic playback', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first));
  await act(async () => result.current.setShuffle(true));
  await act(async () => result.current.addToQueue(second));
  expect(result.current.nextTrack).toEqual(second);
  await act(async () => fireEvent.ended(audio));
  expect(result.current.currentTrack).toEqual(second);
 });
 it('changes playback speed without restarting and keeps it for next songs and loops', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first, tracks));
  expect(audio.playbackRate).toBe(1);
  audio.currentTime = 25;
  const playCalls = vi.mocked(audio.play).mock.calls.length;
  await act(async () => result.current.setPlaybackRate(1.5));
  expect(audio.playbackRate).toBe(1.5);
  expect(audio.currentTime).toBe(25);
  expect(audio.play).toHaveBeenCalledTimes(playCalls);
  expect(audio.paused).toBe(false);
  await act(async () => result.current.next());
  expect(audio.playbackRate).toBe(1.5);
  await act(async () => result.current.setRepeat(true));
  await act(async () => fireEvent.ended(audio));
  expect(audio.playbackRate).toBe(1.5);
  await act(async () => result.current.setPlaybackRate(1));
  expect(audio.playbackRate).toBe(1);
 });
 it.each([.5, .75, 1, 1.25, 1.5, 2])('supports playback speed %s', async rate => {
  const { result, audio } = setup();
  await act(async () => result.current.setPlaybackRate(rate));
  expect(audio.playbackRate).toBe(rate);
 });
 it('ignores unsupported playback speeds', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.setPlaybackRate(1.5));
  await act(async () => result.current.setPlaybackRate(NaN));
  await act(async () => result.current.setPlaybackRate(0));
  expect(audio.playbackRate).toBe(1.5);
 });
 it('seeks within the song bounds and rejects invalid seek values', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first));
  fireEvent.loadedMetadata(audio);
  await act(async () => result.current.seek(45));
  expect(audio.currentTime).toBe(45);
  await act(async () => result.current.seek(999));
  expect(audio.currentTime).toBe(180);
  expect(result.current.time).toBe(180);
  await act(async () => result.current.seek(-5));
  expect(audio.currentTime).toBe(0);
  await act(async () => result.current.seek(NaN));
  expect(audio.currentTime).toBe(0);
 });
 it('starts at 100 percent volume', () => {
  const { result, audio } = setup();
  expect(result.current.volume).toBe(1);
  expect(audio.volume).toBe(1);
 });
 it('makes 80 percent quieter than 100 percent without interrupting playback', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first));
  audio.currentTime = 25;
  const playCalls = vi.mocked(audio.play).mock.calls.length;
  await act(async () => result.current.setVolume(.8));
  expect(result.current.volume).toBe(.8);
  expect(audio.volume).toBeCloseTo(.64);
  await act(async () => result.current.setVolume(1));
  expect(audio.volume).toBe(1);
  expect(audio.currentTime).toBe(25);
  expect(audio.paused).toBe(false);
  expect(audio.play).toHaveBeenCalledTimes(playCalls);
 });
 it.each([0, .2, .5, .8, 1])('applies the loudness taper at slider value %s', async value => {
  const { result, audio } = setup();
  await act(async () => result.current.setVolume(value));
  expect(result.current.volume).toBe(value);
  expect(audio.volume).toBeCloseTo(value ** 2);
 });
 it('changes volume and supports mute and restored volume', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.setVolume(.35));
  expect(audio.volume).toBeCloseTo(.1225);
  await act(async () => result.current.setVolume(0));
  expect(audio.volume).toBe(0);
  await act(async () => result.current.setVolume(.35));
  expect(audio.volume).toBeCloseTo(.1225);
  await act(async () => result.current.setVolume(2));
  expect(audio.volume).toBe(1);
 });
 it('adding to the queue does not start an idle player and appended songs play next', async () => {
  const { result } = setup();
  await act(async () => result.current.addToQueue(second));
  expect(result.current.currentTrack).toBeUndefined();
  expect(result.current.isPlaying).toBe(false);
  await act(async () => result.current.playTrack(first));
  await act(async () => result.current.addToQueue(second));
  await act(async () => result.current.next());
  expect(result.current.currentTrack).toEqual(second);
 });
 it('restarts when the same song is explicitly selected again', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first));
  audio.currentTime = 40;
  await act(async () => result.current.playTrack(first));
  expect(audio.currentTime).toBe(0);
  expect(audio.play).toHaveBeenCalledTimes(2);
 });
 it('clears loading on unavailable audio and allows another song to start', async () => {
  const { result, audio } = setup();
  await act(async () => result.current.playTrack(first));
  fireEvent.error(audio);
  expect(result.current.error).not.toBe('');
  expect(result.current.isLoading).toBe(false);
  expect(result.current.isPlaying).toBe(false);
  await act(async () => result.current.playTrack(second));
  expect(result.current.error).toBe('');
  expect(result.current.currentTrack).toEqual(second);
 });
 it('ignores a stale playback failure after switching songs or dismissing', async () => {
  const { result, audio } = setup();
  let rejectOld: ((error: Error) => void) | undefined;
  vi.mocked(audio.play).mockImplementationOnce(() => new Promise<void>((_, reject) => { rejectOld = reject; }));
  await act(async () => result.current.playTrack(first));
  await act(async () => result.current.playTrack(second));
  await act(async () => { rejectOld?.(new Error('old song failed')); });
  expect(result.current.error).toBe('');
  expect(result.current.currentTrack).toEqual(second);
  expect(result.current.isPlaying).toBe(true);
  let rejectDismissed: ((error: Error) => void) | undefined;
  vi.mocked(audio.play).mockImplementationOnce(() => new Promise<void>((_, reject) => { rejectDismissed = reject; }));
  await act(async () => result.current.playTrack(third));
  await act(async () => result.current.close());
  await act(async () => { rejectDismissed?.(new Error('dismissed song failed')); });
  expect(result.current.error).toBe('');
  expect(result.current.currentTrack).toBeUndefined();
 });
});
