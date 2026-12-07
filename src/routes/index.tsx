import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useFeaturedCarousel } from '@/hooks/use-featured-carousel';
import { ArrowRight, AudioLines, ChevronLeft, ChevronRight, LoaderCircle, Pause, Play } from 'lucide-react';
import { homeOptions } from '@/lib/music/home';
import { musicHead } from '@/lib/music/catalog';
import { ArtistCard, SongCard, SongArtwork, CatalogError, MissingMusic } from '@/components/music/CatalogUI';
import { HomeShelf, HomeCountdown, HomeDiscovery, QuickPick, HomeMix } from '@/components/music/HomeShelves';
import { useMusicPlayer } from '@/components/music/MusicPlayerProvider';
import { Button } from '@/components/ui/button';

export const Route = createFileRoute('/')({
  loader: ({ context }) => context.queryClient.ensureQueryData(homeOptions()),
  head: ({ loaderData }) => musicHead('Discover Ugandan music', 'Explore Binyanyanyanya editorial picks, Ugandan icons, Lugaflow, gospel, dancehall and thousands of songs to discover.', loaderData?.featured[0]?.cover, '/'),
  component: Discover, errorComponent: CatalogError, notFoundComponent: MissingMusic,
});

function Discover() {
  const { data } = useSuspenseQuery(homeOptions());
  const player = useMusicPlayer();
  const featured = data.featured.filter(t => t.cover && !t.cover.includes('no_cover')).slice(0, 6);
  const carousel = useFeaturedCarousel(featured.length);
  const { active, move } = carousel;
  return <div className="home-page">
    <h1 className="sr-only">Binyanyanyanya: stream Ugandan music</h1>
    <section className="spotlight" aria-label="Featured songs" aria-roledescription="carousel"
      onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) carousel.setHovered(true); }}
      onMouseLeave={() => carousel.setHovered(false)}
      onFocusCapture={() => carousel.setFocused(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) carousel.setFocused(false); }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') { event.preventDefault(); move(active + 1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); move(active - 1); }
      }}>
      <div className="spotlight-viewport" ref={carousel.viewport}><div className="spotlight-rail">
        {featured.map((t, i) => <article key={`${t.artistId}-${t.id}`} className="spotlight-slide" aria-roledescription="slide" aria-label={`${i + 1} of ${featured.length}`} inert={i !== active}>
          <SongArtwork track={t} className="spotlight-art" />
          <div className="spotlight-caption">
            <div className="min-w-0">
              <p className="spotlight-label">Featured song</p>
              <Link to="/song/$artistId/$songId" params={{ artistId: t.artistId, songId: t.id }} className="spotlight-title">{t.title}</Link>
              <Link to="/artist/$artistId" params={{ artistId: t.artistId }} className="block truncate text-sm text-muted-foreground">{t.artist}</Link>
            </div>
            {(() => { const on = player.currentTrack?.id === t.id && player.currentTrack.artistId === t.artistId; const busy = on && (player.isPlaying || player.isLoading); return <Button className="rounded-full shrink-0 spotlight-play" size="icon" aria-label={`${busy ? 'Pause' : 'Play'} featured ${t.title}`} onClick={() => on ? player.toggle() : player.playTrack(t, data.featured)}>{on && player.isLoading ? <LoaderCircle className="motion-safe:animate-spin" /> : busy ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}</Button>; })()}
          </div>
        </article>)}
      </div></div>
      <div className="carousel-controls">
        <Button variant="ghost" size="icon" className="carousel-arrow" aria-label="Previous featured song" onClick={() => move(active - 1)}><ChevronLeft /></Button>
        {featured.map((t, i) => <Button key={`${t.artistId}-${t.id}`} variant="ghost" size="icon" className={`carousel-dot ${i === active ? 'active' : ''}`} aria-label={`Show featured song ${i + 1}`} aria-pressed={i === active} onClick={() => move(i)}><span /></Button>)}
        <Button variant="ghost" size="icon" className="carousel-arrow" aria-label="Next featured song" onClick={() => move(active + 1)}><ChevronRight /></Button>
        {!carousel.reducedMotion && <Button variant="ghost" size="icon" className="carousel-arrow" aria-label={carousel.paused ? 'Resume slideshow' : 'Pause slideshow'} title={carousel.paused ? 'Resume slideshow' : 'Pause slideshow'} onClick={() => carousel.setPaused(!carousel.paused)}>{carousel.paused ? <Play /> : <Pause />}</Button>}
      </div>
    </section>
    <header className="home-intro"><div><p className="home-eyebrow"><AudioLines className="size-4" />The sound of Uganda</p><h2>Explore Binyanyanyanya</h2></div><Link to="/artists" search={{ letter: 'All', q: '', page: 1 }} className="home-catalog-link"><span>{data.totalTracks.toLocaleString()} songs<br />{data.totalArtists.toLocaleString()} artists</span><ArrowRight className="size-4" /></Link></header>
    <section className="home-quick-section" aria-label="Quick picks"><h2>Quick picks</h2><div className="home-quick-grid">{data.quick.map(track => <QuickPick key={`${track.artistId}-${track.id}`} track={track} queue={data.quick} />)}</div></section>
    <HomeShelf title="In the spotlight" eyebrow="The Binyanyanyanya selection" seeAll={<Link to="/top-100" search={{ page: 1 }} className="see-all-link">See all</Link>}>{data.featured.map(track => <SongCard key={`${track.artistId}-${track.id}`} track={track} queue={data.featured} />)}</HomeShelf>
    <section className="home-section"><div className="home-section-heading"><div><p className="home-eyebrow">From Kampala and beyond</p><h2>Find your sound</h2></div></div><div className="home-mix-grid">{data.collections.map(collection => <HomeMix key={collection.id} collection={collection} />)}</div></section>
    <HomeCountdown tracks={data.countdown} />
    <HomeShelf title="Artists you love" eyebrow="Explore their catalogs" artist seeAll={<Link to="/artists" search={{ letter: 'All', q: '', page: 1 }} className="see-all-link">See all</Link>}>{data.artists.map(artist => <ArtistCard key={artist.id} artist={artist} />)}</HomeShelf>
    {data.collections.slice(0, 2).map(collection => <HomeShelf key={collection.id} title={collection.title} seeAll={<Link to="/mix/$mixId" params={{ mixId: collection.id }} search={{ page: 1 }} className="see-all-link">See all</Link>}>{collection.tracks.slice(0, 12).map(track => <SongCard key={`${track.artistId}-${track.id}`} track={track} queue={collection.tracks} />)}</HomeShelf>)}
    <HomeShelf title="Ugandan icons" eyebrow="The voices that shaped the sound" artist seeAll={<Link to="/artists" search={{ letter: 'All', q: '', page: 1 }} className="see-all-link">See all</Link>}>{data.icons.map(artist => <ArtistCard key={artist.id} artist={artist} />)}</HomeShelf>
    {data.collections.slice(2).map(collection => <HomeShelf key={collection.id} title={collection.title} seeAll={<Link to="/mix/$mixId" params={{ mixId: collection.id }} search={{ page: 1 }} className="see-all-link">See all</Link>}>{collection.tracks.slice(0, 12).map(track => <SongCard key={`${track.artistId}-${track.id}`} track={track} queue={collection.tracks} />)}</HomeShelf>)}
    <HomeDiscovery initial={data.discovery} />
    <div className="catalog-total"><span>More music. More Uganda.</span><Button asChild variant="outline"><Link to="/artists" search={{ letter: 'All', q: '', page: 1 }}>All artists<ArrowRight /></Link></Button></div>
  </div>;
}
