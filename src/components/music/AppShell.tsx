import { Link, useNavigate, useLocation } from '@tanstack/react-router';
import { Compass, Users, Home, Menu, Search, X, Trophy, Music2, Mic2, Heart, Flame, Radio, AudioLines, Sparkles, GraduationCap, MicVocal, CassetteTape } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetTrigger, SheetContent, SheetTitle, SheetClose } from '@/components/ui/sheet';
import { ThemeToggle, BackToTop } from './ShellControls';
import { SearchForm } from './CatalogUI';
import logoAsset from '@/assets/brand-logo.png.asset.json';

function BrandMark(){return <img className="brand-logo" src={logoAsset.url} alt="" width={36} height={36} />;}
function BrandText(){return <span className="brand-text"><span className="brand-name">BINYANYANYANYA</span><span className="brand-tagline">Tuliku, Kwetuli</span></span>;}

export function AppShell({children}:{children:ReactNode}) {
  const navigate=useNavigate();const path=useLocation({select:l=>l.pathname});
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const search=(q:string)=>{setSearchOpen(false);setMenuOpen(false);void navigate({to:'/search',search:{q,page:1}});};
  useEffect(()=>{setSearchOpen(false);},[path]);
  useEffect(()=>{
    if(searchOpen) searchRef.current?.querySelector('input')?.focus();
    else if(wasOpen.current) searchRef.current?.querySelector<HTMLButtonElement>('.search-toggle')?.focus();
    wasOpen.current=searchOpen;
  },[searchOpen]);
  return <><header className="site-header"><div className="header-inner">
    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetTrigger asChild><Button variant="ghost" size="icon" className="shrink-0 md:hidden" aria-label="Open navigation menu" title="Open navigation menu"><Menu /></Button></SheetTrigger>
      <SheetContent side="left" className="side-navigation" aria-describedby={undefined}>
        <SheetTitle className="side-brand-title"><SheetClose asChild><Link to="/" className="brand side-brand" aria-label="Binyanyanyanya home"><BrandMark/><BrandText/></Link></SheetClose></SheetTitle>
        <div className="side-search"><SearchForm value="" onSearch={search}/></div>
        <nav aria-label="Side navigation" className="side-links">
          <h3 className="side-section-title">Explore music</h3>
          <SheetClose asChild><Button asChild variant="ghost" className={path==='/'?'side-link active':'side-link'}><Link to="/" aria-current={path==='/'?'page':undefined}><Home />Home</Link></Button></SheetClose>
          <SheetClose asChild><Button asChild variant="ghost" className={path.startsWith('/artist')?'side-link active':'side-link'}><Link to="/artists" search={{letter:'All',q:'',page:1}} aria-current={path.startsWith('/artist')?'page':undefined}><Users />Artists</Link></Button></SheetClose>
          <SheetClose asChild><Button asChild variant="ghost" className={path==='/search'?'side-link active':'side-link'}><Link to="/search" search={{q:'',page:1}} aria-current={path==='/search'?'page':undefined}><Search />Search</Link></Button></SheetClose>
          <SheetClose asChild><Button asChild variant="ghost" className={path==='/top-100'?'side-link active':'side-link'}><Link to="/top-100" search={{page:1}} aria-current={path==='/top-100'?'page':undefined}><Trophy />Top 100</Link></Button></SheetClose>
          <SheetClose asChild><Button asChild variant="ghost" className="side-link"><Link to="/" hash="explore"><Compass />Discover</Link></Button></SheetClose>
          <h3 className="side-section-title side-section-divider">Genres & collections</h3>
          {[
            {id:'lugaflow',title:'Lugaflow essentials',icon:Mic2},
            {id:'gospel',title:'Gospel & inspiration',icon:Heart},
            {id:'dancehall',title:'Dancehall selection',icon:Flame},
            {id:'voices',title:'Beautiful voices',icon:AudioLines},
            {id:'classics',title:'Ugandan classics',icon:Radio},
            {id:'next',title:'More artists to know',icon:Sparkles},
            {id:'kadongo-kamu',title:'Kadongo Kamu',icon:Music2},
            {id:'eastern',title:'Eastern',icon:Compass},
            {id:'northern',title:'Northern',icon:Compass},
            {id:'western',title:'Western',icon:Compass},
            {id:'dj-gospel',title:'Gospel',icon:Heart},
            {id:'christmas',title:'Christmas',icon:Sparkles},
            {id:'mixes',title:'Mixes',icon:Radio},
          ].map(({id,title,icon:Icon})=><SheetClose asChild key={id}><Button asChild variant="ghost" className={path===`/mix/${id}`?'side-link active':'side-link'}><Link to="/mix/$mixId" params={{mixId:id}} search={{page:1}} aria-current={path===`/mix/${id}`?'page':undefined}><Icon />{title}</Link></Button></SheetClose>)}
          <h3 className="side-section-title side-section-divider">Fresh Teacher’s Radio</h3>
          {[
            {id:'school-music',title:'School Music',icon:GraduationCap},
            {id:'binyanyanyanya',title:'Binyanyanyanya',icon:MicVocal},
            {id:'other-mixes',title:'Fresh Teacher Mixes',icon:CassetteTape},
          ].map(({id,title,icon:Icon})=><SheetClose asChild key={id}><Button asChild variant="ghost" className={path===`/mix/${id}`?'side-link active':'side-link'}><Link to="/mix/$mixId" params={{mixId:id}} search={{page:1}} aria-current={path===`/mix/${id}`?'page':undefined}><Icon />{title}</Link></Button></SheetClose>)}
        </nav>
        <footer className="side-footer"><p>Tuliku, Kwetuli</p><nav aria-label="Side menu information"><SheetClose asChild><Link to="/about">About</Link></SheetClose><SheetClose asChild><Link to="/privacy">Privacy</Link></SheetClose><SheetClose asChild><Link to="/terms">Terms</Link></SheetClose><SheetClose asChild><Link to="/copyright">Copyright</Link></SheetClose></nav></footer>
      </SheetContent>
    </Sheet>
    <Link to="/" aria-label="Binyanyanyanya home" className="brand"><BrandMark/><BrandText/></Link>
    <nav aria-label="Main navigation" className="desktop-links"><Link to="/" className={path==='/'?'active':''} aria-current={path==='/'?'page':undefined}>Discover</Link><Link to="/artists" search={{letter:'All',q:'',page:1}} className={path.startsWith('/artist')?'active':''} aria-current={path.startsWith('/artist')?'page':undefined}>Artists</Link></nav>
    <div className={searchOpen?'header-search is-open':'header-search'} ref={searchRef} onKeyDown={e=>{if(e.key==='Escape') setSearchOpen(false);}}>
      <Button variant="ghost" size="icon" className="search-toggle shrink-0" aria-label="Open search" title="Search" onClick={()=>setSearchOpen(true)}><Search/></Button>
      {searchOpen && <SearchForm key={path} value="" onSearch={search}/>}
      {searchOpen && <Button variant="ghost" size="icon" className="search-close shrink-0" aria-label="Close search" title="Close search" onClick={()=>setSearchOpen(false)}><X/></Button>}
    </div>
    <ThemeToggle />
  </div></header>
  <main className="app-main">{children}<footer className="site-footer"><span>© {new Date().getUTCFullYear()} Binyanyanyanya. Ugandan music.</span><nav className="footer-links" aria-label="Site information"><Link to="/about">About</Link><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/copyright">Copyright</Link><Link to="/artists" search={{letter:'All',q:'',page:1}}>Browse artists</Link></nav></footer></main><BackToTop /></>;
}
