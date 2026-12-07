import { createContext, useContext, useRef, useState, useEffect, useCallback, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { Play, Pause, SkipBack, SkipForward, VolumeX, ListMusic, X, Shuffle, Repeat, Repeat1, LoaderCircle, ChevronDown, Music2, Gauge } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Content as DialogSurface, Overlay as DialogBackdrop } from '@radix-ui/react-dialog';
import { Dialog, DialogPortal, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Select, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select';
import type { MusicTrack } from '@/lib/music/types';
import { DownloadButton } from './DownloadButton';
import { QueueDialog } from './QueueDialog';
import { artworkFallback, resolveArtwork } from '@/lib/music/artwork';
export type { MusicTrack };
interface Player {
 queue: MusicTrack[]; currentTrack: MusicTrack | undefined; nextTrack: MusicTrack | undefined; currentIndex: number; isPlaying: boolean; isLoading: boolean;
 time: number; duration: number; buffered: { start: number; end: number }[]; error: string;
 playTrack: (track: MusicTrack, queue?: MusicTrack[]) => void; addToQueue: (track: MusicTrack) => void;
 toggle: () => void; next: () => void; previous: () => void; seek: (time: number) => void; close: () => void;
 shuffle: boolean; setShuffle: (value: boolean) => void; repeat: boolean; setRepeat: (value: boolean) => void;
 volume: number; setVolume: (value: number) => void;
 playbackRate: number; setPlaybackRate: (value: number) => void;
 moveQueueTrack: (from: number, to: number) => void;
}
// Plan a complete shuffle once, so Up Next and playback always agree.
function shuffleIndices(length: number, current: number) {
 const remaining = Array.from({ length }, (_, i) => i).filter(i => i !== current);
 for (let i = remaining.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  const a = remaining[i]; const b = remaining[j];
  if (a === undefined || b === undefined) continue;
  remaining[i] = b; remaining[j] = a;
 }
 return remaining;
}
const Context = createContext<Player | null>(null);
export function useMusicPlayer() {
 const player = useContext(Context);
 if (!player) throw new Error('Player is unavailable');
 return player;
}
export function MusicPlayerProvider({ children }: { children: ReactNode }) {
 const ref = useRef<HTMLAudioElement>(null);
 const [queue, setQueue] = useState<MusicTrack[]>([]);
 const [index, setIndex] = useState(-1);
 const [selection, setSelection] = useState(0);
 const [isPlaying, setPlaying] = useState(false);
 const [isLoading, setLoading] = useState(false);
 const [time, setTime] = useState(0);
 const [duration, setDuration] = useState(0);
 const [buffered, setBuffered] = useState<Player['buffered']>([]);
 const [error, setError] = useState('');
 const [volume, setVolumeState] = useState(1);
 const [shuffle, setShuffleState] = useState(false);
 const [repeat, setRepeat] = useState(false);
 const [playbackRate, setPlaybackRateState] = useState(1);
 const wantsPlayback = useRef(false);
 const request = useRef(0);
 const history = useRef<number[]>([]);
 const [remaining, setRemaining] = useState<number[]>([]);
 const currentTrack = queue[index];
 const nextIndex = shuffle ? remaining[0] : index + 1 < queue.length ? index + 1 : undefined;
 const nextTrack = currentTrack ? repeat ? currentTrack : nextIndex === undefined ? undefined : queue[nextIndex] : undefined;
 const fail = useCallback(() => {
  wantsPlayback.current = false;
  setError('This audio is unavailable. Try another song.');
  setPlaying(false);
  setLoading(false);
 }, []);
 const start = useCallback(() => {
  const audio = ref.current;
  if (!audio?.getAttribute('src')) return;
  const attempt = ++request.current;
  wantsPlayback.current = true;
  setError('');
  setLoading(audio.readyState < 3);
  void audio.play().then(() => {
   if (attempt === request.current && wantsPlayback.current && audio.readyState >= 3) setLoading(false);
  }).catch((cause: unknown) => {
   if (attempt !== request.current || !wantsPlayback.current) return;
   if (cause instanceof DOMException && cause.name === 'AbortError') return;
   fail();
  });
 }, [fail]);
 const select = useCallback((tracks: MusicTrack[], selected: number) => {
  if (!tracks[selected]?.audioUrl) return;
  ++request.current;
  wantsPlayback.current = false;
  ref.current?.pause();
  wantsPlayback.current = true;
  setError(''); setTime(0); setDuration(0); setBuffered([]); setPlaying(false); setLoading(true);
  setQueue(tracks); setIndex(selected); setSelection(value => value + 1);
 }, []);
 const playTrack = useCallback((track: MusicTrack, list?: MusicTrack[]) => {
  const tracks = (list ?? [track]).filter(song => song.audioUrl);
  const selected = tracks.findIndex(song => song.id === track.id && song.artistId === track.artistId);
  if (selected < 0) return;
  history.current = [];
  setRemaining(shuffleIndices(tracks.length, selected));
  select(tracks, selected);
 }, [select]);
 const advance = (automatic = false) => {
  if (!currentTrack || !queue.length) return;
  if (automatic && nextIndex === undefined) {
   wantsPlayback.current = false; ++request.current;
   ref.current?.pause(); setPlaying(false); setLoading(false);
   return;
  }
  const cycle = shuffle && nextIndex === undefined ? shuffleIndices(queue.length, index) : remaining;
  const selected = nextIndex ?? (shuffle ? cycle[0] ?? index : 0);
  history.current.push(index);
  if (shuffle) setRemaining(cycle.filter(i => i !== selected));
  select(queue, selected);
 };
 const previous = () => {
  if (!currentTrack) return;
  if ((ref.current?.currentTime ?? 0) > 3) { seek(0); return; }
  const selected = shuffle ? (history.current.pop() ?? index) : (index - 1 + queue.length) % queue.length;
  if (shuffle && selected !== index) setRemaining(pending => [index, ...pending.filter(i => i !== index && i !== selected)]);
  select(queue, selected);
 };
 const toggle = () => {
  const audio = ref.current;
  if (!audio || !currentTrack) return;
  if (wantsPlayback.current || !audio.paused) {
   wantsPlayback.current = false; ++request.current;
   audio.pause(); setPlaying(false); setLoading(false);
  } else start();
 };
 const seek = (value: number) => {
  const audio = ref.current;
  if (!audio || !Number.isFinite(value) || !Number.isFinite(duration) || duration <= 0) return;
  const target = Math.max(0, Math.min(value, duration));
  audio.currentTime = target; setTime(target);
 };
 const close = () => {
  wantsPlayback.current = false; ++request.current;
  const audio = ref.current;
  if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load(); }
  setQueue([]); setIndex(-1); setPlaying(false); setLoading(false); setTime(0); setDuration(0); setBuffered([]); setError('');
  history.current = []; setRemaining([]);
 };
 const setShuffle = (value: boolean) => {
  history.current = []; setRemaining(shuffleIndices(queue.length, index)); setShuffleState(value);
 };
 const moveQueueTrack = (from: number, to: number) => {
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to < 0 || from >= queue.length || to >= queue.length || from === to) return;
  const order = queue.map((_, i) => i);
  const [moved] = order.splice(from, 1);
  if (moved === undefined) return;
  order.splice(to, 0, moved);
  const tracks = order.flatMap(i => queue[i] ? [queue[i]] : []);
  // Index remapping keeps even duplicate queue entries and the playing audio intact.
  setIndex(order.indexOf(index)); setQueue(tracks);
  history.current = []; setRemaining([]); setShuffleState(false);
 };
 const setVolume = (value: number) => { if (Number.isFinite(value)) setVolumeState(Math.max(0, Math.min(1, value))); };
 const setPlaybackRate = (value: number) => { if ([.5, .75, 1, 1.25, 1.5, 2].includes(value)) setPlaybackRateState(value); };
 const updateBuffer = (audio: HTMLAudioElement) => {
  const ranges: Player['buffered'] = [];
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
   for (let i = 0; i < audio.buffered.length; i++) {
    const start = Math.max(0, audio.buffered.start(i));
    const end = Math.min(audio.duration, audio.buffered.end(i));
    if (Number.isFinite(start) && Number.isFinite(end) && end > start) ranges.push({ start, end });
   }
  }
  setBuffered(ranges);
 };
 useEffect(() => {
  const audio = ref.current;
  if (!audio || !currentTrack || !wantsPlayback.current) return;
  audio.load(); audio.playbackRate = playbackRate; start();
 }, [currentTrack?.audioUrl, selection, start]);
 // A loudness taper makes each slider step audible instead of crowding the loud end.
 useEffect(() => { if (ref.current) ref.current.volume = volume ** 2; }, [volume]);
 useEffect(() => { if (ref.current) ref.current.playbackRate = playbackRate; }, [playbackRate]);
 return <Context.Provider value={{ queue, currentTrack, nextTrack, currentIndex: index, isPlaying, isLoading, time, duration, buffered, error, playTrack,
  addToQueue: track => { if (track.audioUrl) { setQueue(tracks => [...tracks, track]); setRemaining(pending => [...pending, queue.length]); } }, moveQueueTrack,
  toggle, next: () => advance(), previous, seek, close, shuffle, setShuffle, repeat, setRepeat, volume, setVolume, playbackRate, setPlaybackRate }}>
  {children}
  <audio ref={ref} src={currentTrack?.audioUrl} preload="none"
   onPlay={() => { if (wantsPlayback.current) setPlaying(true); }}
   onPlaying={() => { if (wantsPlayback.current) { setPlaying(true); setLoading(false); } }}
   onPause={() => setPlaying(false)}
   onWaiting={() => { if (wantsPlayback.current) setLoading(true); }}
   onSeeking={event => { if (wantsPlayback.current) setLoading(event.currentTarget.readyState < 3); }}
   onSeeked={event => { if (event.currentTarget.readyState >= 3) setLoading(false); updateBuffer(event.currentTarget); }}
   onCanPlay={event => { if (!event.currentTarget.paused) setLoading(false); }}
   onTimeUpdate={event => setTime(event.currentTarget.currentTime)}
   onLoadedMetadata={event => { const value = event.currentTarget.duration; setDuration(Number.isFinite(value) ? value : 0); updateBuffer(event.currentTarget); }}
   onDurationChange={event => { const value = event.currentTarget.duration; setDuration(Number.isFinite(value) ? value : 0); updateBuffer(event.currentTarget); }}
   onProgress={event => updateBuffer(event.currentTarget)}
   onEmptied={() => setBuffered([])}
   onError={() => { if (ref.current?.getAttribute('src')) fail(); }}
   onEnded={() => {
    setLoading(false);
    if (repeat) { if (ref.current) ref.current.currentTime = 0; setTime(0); start(); }
    else advance(true);
   }} />
 </Context.Provider>;
}
function clock(value: number) { return Number.isFinite(value) ? `${Math.floor(value / 60)}:${String(Math.floor(value % 60)).padStart(2, '0')}` : '0:00'; }
export function volumeLevel(volume: number): 0 | 1 | 2 | 3 {
 if (volume <= 0) return 0;
 if (volume <= .5) return 1;
 return volume < 1 ? 2 : 3;
}
function VolumeIcon({ volume }: { volume: number }) {
 const level = volumeLevel(volume);
 if (!level) return <VolumeX />;
 return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M9 5 4 9H1v6h3l5 4Z" />
  <path d="M13 10v4" />
  {level >= 2 && <path d="M17 7v10" />}
  {level >= 3 && <path d="M21 4v16" />}
 </svg>;
}
const EXPAND_EVENT = 'ugatunes:expand-player';
/** Asks the global player to show its full-screen view. */
export function openFullPlayer() { window.dispatchEvent(new Event(EXPAND_EVENT)); }
export function GlobalMusicPlayer() {
 const p = useMusicPlayer();
 const [expanded, setExpanded] = useState(true);
 const [queueOpen, setQueueOpen] = useState(false);
 const [volumeOpen, setVolumeOpen] = useState(false);
 const expandRef = useRef<HTMLButtonElement>(null);
 const track = p.currentTrack;
 useEffect(() => {
  if (!track) { setExpanded(true); setQueueOpen(false); setVolumeOpen(false); }
 }, [track]);
 useEffect(() => {
  const open = () => setExpanded(true);
  window.addEventListener(EXPAND_EVENT, open);
  return () => window.removeEventListener(EXPAND_EVENT, open);
 }, []);
 if (!track) return null;
 const minimise = () => { setExpanded(false); setQueueOpen(false); setVolumeOpen(false); };
 const pauseLabel = p.isPlaying || p.isLoading ? 'Pause' : 'Play';
 const playIcon = p.isLoading ? <LoaderCircle className="motion-safe:animate-spin" /> : p.isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" />;
 const status = <>{p.isLoading && <p role="status" className="text-xs text-highlight">{p.time > 0 ? 'Buffering…' : 'Loading…'}</p>}{p.error && <p role="alert" className="text-xs text-destructive">{p.error}</p>}</>;
 const artwork = track.cover ? <img key={track.cover} src={resolveArtwork(track.cover)} alt={`${track.title} cover`} className="now-playing-art" onError={event => { const fallback=artworkFallback(track.cover,event.currentTarget.getAttribute('src')??''); if(fallback) event.currentTarget.src=fallback; else event.currentTarget.hidden=true; }} /> : null;
 return <>
  {!expanded && <Button ref={expandRef} className="player-floating" aria-label="Expand music player" title={`Open player: ${track.title}`} onClick={() => setExpanded(true)}>
   {p.isLoading ? <LoaderCircle className="motion-safe:animate-spin" /> : <span className={`eq-bars ${p.isPlaying ? 'is-playing' : ''}`} aria-hidden="true"><span /><span /><span /><span /></span>}
  </Button>}
  <Dialog open={expanded} onOpenChange={value => { if (!value) minimise(); else setExpanded(true); }}>
   <DialogPortal>
    <DialogBackdrop className="now-playing-backdrop" />
    <DialogSurface className="now-playing-dialog" onCloseAutoFocus={event => { event.preventDefault(); expandRef.current?.focus(); }}>
     <header className="now-playing-header">
      <Button variant="ghost" className="player-control now-playing-header-control" aria-label="Minimise player" title="Minimise player" onClick={minimise}><ChevronDown /><span>Minimise</span></Button>
      <span className="now-playing-eyebrow">NOW PLAYING</span>
      <Button variant="ghost" className="player-control now-playing-header-control" aria-label="Close player" title="Stop and close player" onClick={p.close}><X /><span>Close</span></Button>
     </header>
     <div className="now-playing-body">
      <div className="now-playing-cover">
       {<><Music2 className="now-playing-placeholder" aria-hidden="true" />{artwork}</>}
      </div>
      <div className="now-playing-details">
       <DialogTitle asChild><h1><Link to="/song/$artistId/$songId" params={{ artistId: track.artistId, songId: track.id }} onClick={minimise}>{track.title}</Link></h1></DialogTitle>
       <DialogDescription asChild><p><Link to="/artist/$artistId" params={{ artistId: track.artistId }} onClick={minimise}>{track.artist}</Link></p></DialogDescription>
       {status}
      </div>
      <div className="now-playing-seek">
       <div className="now-playing-timeline">
        <div className="now-playing-timeline-rail" aria-hidden="true">
         {p.duration > 0 && p.buffered.map(range => <span key={range.start} className="now-playing-buffer" style={{ left: `${range.start / p.duration * 100}%`, width: `${(range.end - range.start) / p.duration * 100}%` }} />)}
         <span className="now-playing-progress" style={{ width: `${p.duration > 0 ? Math.min(p.time / p.duration, 1) * 100 : 0}%` }} />
        </div>
        <input aria-label="Seek" type="range" min="0" max={p.duration} value={Math.min(p.time, p.duration) || 0} step=".1" disabled={!p.duration} onChange={event => p.seek(Number(event.target.value))} />
       </div>
       <div className="flex justify-between text-xs text-muted-foreground"><span>{clock(p.time)}</span><span>{clock(p.duration)}</span></div>
      </div>
      <div className="now-playing-transport">
       <Button variant="ghost" size="icon" className={p.shuffle ? 'text-primary' : 'text-muted-foreground'} title="Shuffle" aria-label="Shuffle" aria-pressed={p.shuffle} onClick={() => p.setShuffle(!p.shuffle)}><Shuffle /></Button>
       <Button variant="ghost" size="icon" className="now-playing-skip" title="Previous song" aria-label="Previous song" onClick={p.previous}><SkipBack fill="currentColor" /></Button>
       <Button className="now-playing-play" size="icon" title={pauseLabel} aria-label={pauseLabel} onClick={p.toggle}>{playIcon}</Button>
       <Button variant="ghost" size="icon" className="now-playing-skip" title="Next song" aria-label="Next song" onClick={p.next}><SkipForward fill="currentColor" /></Button>
       <Button variant="ghost" size="icon" className={p.repeat ? 'text-primary' : 'text-muted-foreground'} title={p.repeat ? 'Repeat song: on' : 'Repeat song: off'} aria-label="Repeat song" aria-pressed={p.repeat} onClick={() => p.setRepeat(!p.repeat)}>{p.repeat ? <Repeat1 /> : <Repeat />}</Button>
      </div>
      <footer className="now-playing-tools">
       <DownloadButton key={`${track.artistId}-${track.id}`} track={track} player />
       <Button variant="ghost" className={`player-control ${queueOpen ? 'text-primary' : ''}`} aria-label="Queue" title="Play queue" aria-expanded={queueOpen} onClick={() => setQueueOpen(!queueOpen)}><ListMusic /><span>Queue</span></Button>
       <Popover open={volumeOpen} onOpenChange={setVolumeOpen}>
        <PopoverTrigger asChild><Button variant="ghost" className="player-control" title={`Adjust volume: ${Math.round(p.volume * 100)}%`} aria-label="Adjust volume"><VolumeIcon volume={p.volume} /><span>Volume</span></Button></PopoverTrigger>
        <PopoverContent side="top" align="center" sideOffset={12} className="z-[80] w-56" aria-label="Volume controls">
         <div className="mb-3 flex items-center justify-between text-sm"><label htmlFor="player-volume">Volume</label><output htmlFor="player-volume" className="text-muted-foreground">{Math.round(p.volume * 100)}%</output></div>
         <input id="player-volume" aria-label="Volume" aria-valuetext={`${Math.round(p.volume * 100)} percent`} type="range" min="0" max="100" step="1" value={Math.round(p.volume * 100)} onChange={event => p.setVolume(Number(event.target.value) / 100)} className="h-6 w-full" />
        </PopoverContent>
       </Popover>
       <Select value={String(p.playbackRate)} onValueChange={value => p.setPlaybackRate(Number(value))}>
        <SelectTrigger id="player-speed" className="player-control now-playing-speed" aria-label="Playback speed" title="Playback speed"><Gauge /><span>Speed {p.playbackRate}×</span></SelectTrigger>
        <SelectContent side="top" align="end" className="z-[90]">{[.5, .75, 1, 1.25, 1.5, 2].map(rate => <SelectItem key={rate} value={String(rate)}>{rate === 1 ? '1× (Normal)' : `${rate}×`}</SelectItem>)}</SelectContent>
       </Select>
       </footer>
      <QueueDialog open={queueOpen} onOpenChange={setQueueOpen} queue={p.queue} currentIndex={p.currentIndex} onPlay={song => p.playTrack(song, p.queue)} onMove={p.moveQueueTrack} />
      <section className="now-playing-up-next" aria-label="Next song" aria-live="polite" aria-atomic="true"><span className="now-playing-up-next-label">Up Next</span>{p.nextTrack ? <><p key={`${p.nextTrack.artistId}-${p.nextTrack.id}`} className="now-playing-up-next-title">{p.nextTrack.title}</p><span className="now-playing-up-next-artist">{p.nextTrack.artist}{p.repeat ? ' · Repeat song' : ''}</span></> : <p className="text-muted-foreground">End of queue</p>}</section>
      </div>
     </DialogSurface>
   </DialogPortal>
  </Dialog>
 </>;
}
