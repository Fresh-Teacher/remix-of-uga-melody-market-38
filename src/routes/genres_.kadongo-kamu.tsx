import logoAsset from "@/assets/binyanyanyanya-logo.png.asset.json";
import { useState as useLoadedState } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import type { ReactNode, CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/genres.kadongo-kamu.css?raw";

export const Route = createFileRoute("/genres_/kadongo-kamu")({
  beforeLoad: () => { throw redirect({ to: '/mix/$mixId', params: { mixId: 'kadongo-kamu' }, search: { page: 1 }, statusCode: 301 }); },
  head: () => ({ meta: [{"title": "Kadongo Kamu Music — Binyanyanyanya"}, {"name": "description", "content": "Explore Kadongo Kamu songs and artists on Binyanyanyanya."}, {"property": "og:title", "content": "Kadongo Kamu Music — Binyanyanyanya"}, {"property": "og:description", "content": "Explore Kadongo Kamu songs and artists on Binyanyanyanya."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "i5sUPG_variable", "lang": "en" }, body: { "className": "\x6din-h-dvh", "data-site-import-popup-incomplete": "limit" } } },
  component: Index,
});

function Index() {
  const [loadedMore, setLoadedMore] = useLoadedState(false);
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && ![menuRoot0.current, menuRoot1.current].some(root => root?.contains(event.target as Node))) setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenMenu0(null); };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("click", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [openMenu0]);
  return (
    <>
      <style>{capturedCSS}</style>
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}"}</style>
      <div hidden />
      <div className={"flex min-h-dvh flex-col pb-[calc(var(--tabbar-height)+var(--player-height)+var(--safe-bottom))] \x6dd:\x70b-(\x2d-player-height)"}>
        <ImportedHeader />
        <main className="flex-1" id="content">
          <article>
            <header className="mx-auto flex max-w-6xl items-center gap-4 px-4 pt-6 pb-6 md:gap-6 md:pt-10">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-24 md:w-40"} style={{ color: "transparent" }} alt="" width="720" height="720" decoding="async" sizes="(min-width: 768px) 160px, 96px" srcSet="/site-assets/b6ff393688d94fc2.png 32w, /site-assets/b6ff393688d94fc2.png 48w, /site-assets/b6ff393688d94fc2.png 64w, /site-assets/b6ff393688d94fc2.png 96w, /site-assets/ec7381c907a45135.png 128w, /site-assets/ec7381c907a45135.png 256w, /site-assets/3c3e0e45a8ced7d2.png 384w, /site-assets/3c3e0e45a8ced7d2.png 640w, /site-assets/3c3e0e45a8ced7d2.png 750w, /site-assets/3c3e0e45a8ced7d2.png 828w, /site-assets/3c3e0e45a8ced7d2.png 1080w, /site-assets/3c3e0e45a8ced7d2.png 1200w, /site-assets/3c3e0e45a8ced7d2.png 1920w, /site-assets/3c3e0e45a8ced7d2.png 2048w, /site-assets/3c3e0e45a8ced7d2.png 3840w" src="/site-assets/3c3e0e45a8ced7d2.png" />
              <div className="flex min-w-0 flex-col gap-2">
                <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">Genre</p>
                <h1 className="text-3xl font-bold md:text-5xl">Kadongo Kamu</h1>
                <div className="mt-1">
                  <button className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62g-primary-solid text-primary-foreground \x68over:\x62g-primary-solid/\x385 gap-1.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 rounded-full px-6 text-base"} data-variant="default"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /></svg>Play</button>
                </div>
              </div>
            </header>
            <section className="mx-auto max-w-6xl px-2 pb-10" aria-label="Songs">
              <div className="flex flex-col gap-4">
                <ol className="flex flex-col" aria-label="Kadongo Kamu songs">
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Akasimu">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/00106ecd5346476b.jpg 32w, /site-assets/00106ecd5346476b.jpg 48w, /site-assets/00106ecd5346476b.jpg 64w, /site-assets/00106ecd5346476b.jpg 96w, /site-assets/e8b56cd0adadc49b.jpg 128w, /site-assets/e8b56cd0adadc49b.jpg 256w, /site-assets/3900f525bb62ce19.jpg 384w, /site-assets/3900f525bb62ce19.jpg 640w, /site-assets/3900f525bb62ce19.jpg 750w, /site-assets/3900f525bb62ce19.jpg 828w, /site-assets/3900f525bb62ce19.jpg 1080w, /site-assets/3900f525bb62ce19.jpg 1200w, /site-assets/3900f525bb62ce19.jpg 1920w, /site-assets/3900f525bb62ce19.jpg 2048w, /site-assets/3900f525bb62ce19.jpg 3840w" src="/site-assets/3900f525bb62ce19.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/9rjqgrz3skr-bdb486d2ff7232b2">Akasimu</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/fredsebbaale">fred sebbaale</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>8:53</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-label="Like Akasimu" aria-haspopup="dialog" aria-controls="radix-_r_4m_">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Akasimu" type="button" id="radix-_R_61elubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Kabuladda">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/080145ce7422ea1f.jpg 32w, /site-assets/080145ce7422ea1f.jpg 48w, /site-assets/080145ce7422ea1f.jpg 64w, /site-assets/080145ce7422ea1f.jpg 96w, /site-assets/4733a55607d8e267.jpg 128w, /site-assets/4733a55607d8e267.jpg 256w, /site-assets/01168e4c81418ddf.jpg 384w, /site-assets/01168e4c81418ddf.jpg 640w, /site-assets/01168e4c81418ddf.jpg 750w, /site-assets/01168e4c81418ddf.jpg 828w, /site-assets/01168e4c81418ddf.jpg 1080w, /site-assets/01168e4c81418ddf.jpg 1200w, /site-assets/01168e4c81418ddf.jpg 1920w, /site-assets/01168e4c81418ddf.jpg 2048w, /site-assets/01168e4c81418ddf.jpg 3840w" src="/site-assets/01168e4c81418ddf.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/3odfwz3sqyg-f1d238e1e800c987">Kabuladda</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/hermanbasudde">herman basudde</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>5:43</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-expanded={openMenu0 === "observed-2"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-2" ? null : "observed-2"); }} type="button" aria-label="Like Kabuladda" aria-haspopup="dialog" aria-controls="radix-_r_4p_">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Kabuladda" type="button" id="radix-_R_62elubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Nakakawa Part 1">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/08dd138f96de1949.jpg 32w, /site-assets/08dd138f96de1949.jpg 48w, /site-assets/08dd138f96de1949.jpg 64w, /site-assets/08dd138f96de1949.jpg 96w, /site-assets/bd635658ab0067c1.jpg 128w, /site-assets/bd635658ab0067c1.jpg 256w, /site-assets/ab5c3c13411f0164.jpg 384w, /site-assets/ab5c3c13411f0164.jpg 640w, /site-assets/ab5c3c13411f0164.jpg 750w, /site-assets/ab5c3c13411f0164.jpg 828w, /site-assets/ab5c3c13411f0164.jpg 1080w, /site-assets/ab5c3c13411f0164.jpg 1200w, /site-assets/ab5c3c13411f0164.jpg 1920w, /site-assets/ab5c3c13411f0164.jpg 2048w, /site-assets/ab5c3c13411f0164.jpg 3840w" src="/site-assets/ab5c3c13411f0164.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/yul1zy1ch9k-683c490cf2847fc3">Nakakawa Part 1</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/matialuyima">matia luyima</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>7:13</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Nakakawa Part 1" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Nakakawa Part 1" type="button" id="radix-_R_63elubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Mukazi Mugya- Nabiryo Immaculate">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/080145ce7422ea1f.jpg 32w, /site-assets/080145ce7422ea1f.jpg 48w, /site-assets/080145ce7422ea1f.jpg 64w, /site-assets/080145ce7422ea1f.jpg 96w, /site-assets/4733a55607d8e267.jpg 128w, /site-assets/4733a55607d8e267.jpg 256w, /site-assets/01168e4c81418ddf.jpg 384w, /site-assets/01168e4c81418ddf.jpg 640w, /site-assets/01168e4c81418ddf.jpg 750w, /site-assets/01168e4c81418ddf.jpg 828w, /site-assets/01168e4c81418ddf.jpg 1080w, /site-assets/01168e4c81418ddf.jpg 1200w, /site-assets/01168e4c81418ddf.jpg 1920w, /site-assets/01168e4c81418ddf.jpg 2048w, /site-assets/01168e4c81418ddf.jpg 3840w" src="/site-assets/01168e4c81418ddf.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/znnjsbuvimm-4c00878ec1da2217">Mukazi Mugya- Nabiryo Immaculate</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/hermanbasudde">herman basudde</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>9:59</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Mukazi Mugya- Nabiryo Immaculate" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Mukazi Mugya- Nabiryo Immaculate" type="button" id="radix-_R_64elubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Amanyuka G'ensi">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/b1adbc72e83541d8.jpg 32w, /site-assets/b1adbc72e83541d8.jpg 48w, /site-assets/b1adbc72e83541d8.jpg 64w, /site-assets/b1adbc72e83541d8.jpg 96w, /site-assets/f1355e68ccc005c3.jpg 128w, /site-assets/f1355e68ccc005c3.jpg 256w, /site-assets/cfee5c5d4ef894b2.jpg 384w, /site-assets/cfee5c5d4ef894b2.jpg 640w, /site-assets/cfee5c5d4ef894b2.jpg 750w, /site-assets/cfee5c5d4ef894b2.jpg 828w, /site-assets/cfee5c5d4ef894b2.jpg 1080w, /site-assets/cfee5c5d4ef894b2.jpg 1200w, /site-assets/cfee5c5d4ef894b2.jpg 1920w, /site-assets/cfee5c5d4ef894b2.jpg 2048w, /site-assets/cfee5c5d4ef894b2.jpg 3840w" src="/site-assets/cfee5c5d4ef894b2.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/emyumbtouec-ca680bfa1cfa52c1">Amanyuka G'ensi</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kizitozavuga">kizito zavuga</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>6:32</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Amanyuka G'ensi" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Amanyuka G'ensi" type="button" id="radix-_R_65elubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Obubenje">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/c1f9d66fa29634aa.jpg 32w, /site-assets/c1f9d66fa29634aa.jpg 48w, /site-assets/c1f9d66fa29634aa.jpg 64w, /site-assets/c1f9d66fa29634aa.jpg 96w, /site-assets/f8c356b2bd1d931a.jpg 128w, /site-assets/f8c356b2bd1d931a.jpg 256w, /site-assets/7e0ee33cb5f9729e.jpg 384w, /site-assets/7e0ee33cb5f9729e.jpg 640w, /site-assets/7e0ee33cb5f9729e.jpg 750w, /site-assets/7e0ee33cb5f9729e.jpg 828w, /site-assets/7e0ee33cb5f9729e.jpg 1080w, /site-assets/7e0ee33cb5f9729e.jpg 1200w, /site-assets/7e0ee33cb5f9729e.jpg 1920w, /site-assets/7e0ee33cb5f9729e.jpg 2048w, /site-assets/7e0ee33cb5f9729e.jpg 3840w" src="/site-assets/7e0ee33cb5f9729e.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/xmkrwl1wbo4-5baa4d959d374e2d">Obubenje</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/fredsebatta">fred sebatta</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>6:14</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Obubenje" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Obubenje" type="button" id="radix-_R_66elubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Muzeeyi">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/b1adbc72e83541d8.jpg 32w, /site-assets/b1adbc72e83541d8.jpg 48w, /site-assets/b1adbc72e83541d8.jpg 64w, /site-assets/b1adbc72e83541d8.jpg 96w, /site-assets/f1355e68ccc005c3.jpg 128w, /site-assets/f1355e68ccc005c3.jpg 256w, /site-assets/cfee5c5d4ef894b2.jpg 384w, /site-assets/cfee5c5d4ef894b2.jpg 640w, /site-assets/cfee5c5d4ef894b2.jpg 750w, /site-assets/cfee5c5d4ef894b2.jpg 828w, /site-assets/cfee5c5d4ef894b2.jpg 1080w, /site-assets/cfee5c5d4ef894b2.jpg 1200w, /site-assets/cfee5c5d4ef894b2.jpg 1920w, /site-assets/cfee5c5d4ef894b2.jpg 2048w, /site-assets/cfee5c5d4ef894b2.jpg 3840w" src="/site-assets/cfee5c5d4ef894b2.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/clxtiyfpysr-c4b51b940e42e142">Muzeeyi</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kizitozavuga">kizito zavuga</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>8:07</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Muzeeyi" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Muzeeyi" type="button" id="radix-_R_67elubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Muyige Okuyamba">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a38e00152b53743b.jpg 32w, /site-assets/a38e00152b53743b.jpg 48w, /site-assets/a38e00152b53743b.jpg 64w, /site-assets/a38e00152b53743b.jpg 96w, /site-assets/c4c6e01843bbe23e.jpg 128w, /site-assets/c4c6e01843bbe23e.jpg 256w, /site-assets/ccefe10fed0b2d68.jpg 384w, /site-assets/ccefe10fed0b2d68.jpg 640w, /site-assets/ccefe10fed0b2d68.jpg 750w, /site-assets/ccefe10fed0b2d68.jpg 828w, /site-assets/ccefe10fed0b2d68.jpg 1080w, /site-assets/ccefe10fed0b2d68.jpg 1200w, /site-assets/ccefe10fed0b2d68.jpg 1920w, /site-assets/ccefe10fed0b2d68.jpg 2048w, /site-assets/ccefe10fed0b2d68.jpg 3840w" src="/site-assets/ccefe10fed0b2d68.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ijuaqwgwigp-a3b4b2ed7c84f0ed">Muyige Okuyamba</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/livingstonekasozi">livingstone kasozi</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>5:53</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Muyige Okuyamba" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Muyige Okuyamba" type="button" id="radix-_R_68elubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Dunia Etabuse">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/334032fead53c8c7.jpg 32w, /site-assets/334032fead53c8c7.jpg 48w, /site-assets/334032fead53c8c7.jpg 64w, /site-assets/334032fead53c8c7.jpg 96w, /site-assets/bed1d085eeabf90e.jpg 128w, /site-assets/bed1d085eeabf90e.jpg 256w, /site-assets/756b069e649e36b7.jpg 384w, /site-assets/756b069e649e36b7.jpg 640w, /site-assets/756b069e649e36b7.jpg 750w, /site-assets/756b069e649e36b7.jpg 828w, /site-assets/756b069e649e36b7.jpg 1080w, /site-assets/756b069e649e36b7.jpg 1200w, /site-assets/756b069e649e36b7.jpg 1920w, /site-assets/756b069e649e36b7.jpg 2048w, /site-assets/756b069e649e36b7.jpg 3840w" src="/site-assets/756b069e649e36b7.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/5oww7svvhrx-92b4d0a61e2673f6">Dunia Etabuse</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/matialuyima">matia luyima</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>10:12</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Dunia Etabuse" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Dunia Etabuse" type="button" id="radix-_R_69elubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Abakyaala Ababiri">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/b8bbe34047e68548.jpg 32w, /site-assets/b8bbe34047e68548.jpg 48w, /site-assets/b8bbe34047e68548.jpg 64w, /site-assets/b8bbe34047e68548.jpg 96w, /site-assets/b9861d7501f90ee7.jpg 128w, /site-assets/b9861d7501f90ee7.jpg 256w, /site-assets/1527ec74efa47562.jpg 384w, /site-assets/1527ec74efa47562.jpg 640w, /site-assets/1527ec74efa47562.jpg 750w, /site-assets/1527ec74efa47562.jpg 828w, /site-assets/1527ec74efa47562.jpg 1080w, /site-assets/1527ec74efa47562.jpg 1200w, /site-assets/1527ec74efa47562.jpg 1920w, /site-assets/1527ec74efa47562.jpg 2048w, /site-assets/1527ec74efa47562.jpg 3840w" src="/site-assets/1527ec74efa47562.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/tlmwadypjxg-25561688fcc71e9f">Abakyaala Ababiri</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/matialuyima">matia luyima</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>12:06</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Abakyaala Ababiri" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Abakyaala Ababiri" type="button" id="radix-_R_6aelubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ssebaggala">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/b1adbc72e83541d8.jpg 32w, /site-assets/b1adbc72e83541d8.jpg 48w, /site-assets/b1adbc72e83541d8.jpg 64w, /site-assets/b1adbc72e83541d8.jpg 96w, /site-assets/f1355e68ccc005c3.jpg 128w, /site-assets/f1355e68ccc005c3.jpg 256w, /site-assets/cfee5c5d4ef894b2.jpg 384w, /site-assets/cfee5c5d4ef894b2.jpg 640w, /site-assets/cfee5c5d4ef894b2.jpg 750w, /site-assets/cfee5c5d4ef894b2.jpg 828w, /site-assets/cfee5c5d4ef894b2.jpg 1080w, /site-assets/cfee5c5d4ef894b2.jpg 1200w, /site-assets/cfee5c5d4ef894b2.jpg 1920w, /site-assets/cfee5c5d4ef894b2.jpg 2048w, /site-assets/cfee5c5d4ef894b2.jpg 3840w" src="/site-assets/cfee5c5d4ef894b2.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/2foxfj4kzv1-21100eeabe856b84">Ssebaggala</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kizitozavuga">kizito zavuga</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>7:35</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Ssebaggala" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ssebaggala" type="button" id="radix-_R_6belubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Abagabi">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/6b6ab3603f77b688.jpg 32w, /site-assets/6b6ab3603f77b688.jpg 48w, /site-assets/6b6ab3603f77b688.jpg 64w, /site-assets/6b6ab3603f77b688.jpg 96w, /site-assets/da4a1b277d49a6af.jpg 128w, /site-assets/da4a1b277d49a6af.jpg 256w, /site-assets/2ab79d2ba326d842.jpg 384w, /site-assets/2ab79d2ba326d842.jpg 640w, /site-assets/2ab79d2ba326d842.jpg 750w, /site-assets/2ab79d2ba326d842.jpg 828w, /site-assets/2ab79d2ba326d842.jpg 1080w, /site-assets/2ab79d2ba326d842.jpg 1200w, /site-assets/2ab79d2ba326d842.jpg 1920w, /site-assets/2ab79d2ba326d842.jpg 2048w, /site-assets/2ab79d2ba326d842.jpg 3840w" src="/site-assets/2ab79d2ba326d842.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/71oqlczmy3p-13dac96e65204537">Abagabi</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kizitozavuga">kizito zavuga</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>5:13</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Abagabi" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Abagabi" type="button" id="radix-_R_6celubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Munakampala">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/b1adbc72e83541d8.jpg 32w, /site-assets/b1adbc72e83541d8.jpg 48w, /site-assets/b1adbc72e83541d8.jpg 64w, /site-assets/b1adbc72e83541d8.jpg 96w, /site-assets/f1355e68ccc005c3.jpg 128w, /site-assets/f1355e68ccc005c3.jpg 256w, /site-assets/cfee5c5d4ef894b2.jpg 384w, /site-assets/cfee5c5d4ef894b2.jpg 640w, /site-assets/cfee5c5d4ef894b2.jpg 750w, /site-assets/cfee5c5d4ef894b2.jpg 828w, /site-assets/cfee5c5d4ef894b2.jpg 1080w, /site-assets/cfee5c5d4ef894b2.jpg 1200w, /site-assets/cfee5c5d4ef894b2.jpg 1920w, /site-assets/cfee5c5d4ef894b2.jpg 2048w, /site-assets/cfee5c5d4ef894b2.jpg 3840w" src="/site-assets/cfee5c5d4ef894b2.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ej9zacjcpq5-879c9e61a2bcc19c">Munakampala</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kizitozavuga">kizito zavuga</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>11:12</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Munakampala" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Munakampala" type="button" id="radix-_R_6delubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Laisi">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/382435fa1b7b154b.jpg 32w, /site-assets/382435fa1b7b154b.jpg 48w, /site-assets/382435fa1b7b154b.jpg 64w, /site-assets/382435fa1b7b154b.jpg 96w, /site-assets/01f3931892fe04ba.jpg 128w, /site-assets/01f3931892fe04ba.jpg 256w, /site-assets/92ec1e7e8519ca49.jpg 384w, /site-assets/92ec1e7e8519ca49.jpg 640w, /site-assets/92ec1e7e8519ca49.jpg 750w, /site-assets/92ec1e7e8519ca49.jpg 828w, /site-assets/92ec1e7e8519ca49.jpg 1080w, /site-assets/92ec1e7e8519ca49.jpg 1200w, /site-assets/92ec1e7e8519ca49.jpg 1920w, /site-assets/92ec1e7e8519ca49.jpg 2048w, /site-assets/92ec1e7e8519ca49.jpg 3840w" src="/site-assets/92ec1e7e8519ca49.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/jw5irkslgl0-b7fad2053469d2af">Laisi</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/matialuyima">matia luyima</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>8:45</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Laisi" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Laisi" type="button" id="radix-_R_6eelubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ekiwomereze">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/b1adbc72e83541d8.jpg 32w, /site-assets/b1adbc72e83541d8.jpg 48w, /site-assets/b1adbc72e83541d8.jpg 64w, /site-assets/b1adbc72e83541d8.jpg 96w, /site-assets/f1355e68ccc005c3.jpg 128w, /site-assets/f1355e68ccc005c3.jpg 256w, /site-assets/cfee5c5d4ef894b2.jpg 384w, /site-assets/cfee5c5d4ef894b2.jpg 640w, /site-assets/cfee5c5d4ef894b2.jpg 750w, /site-assets/cfee5c5d4ef894b2.jpg 828w, /site-assets/cfee5c5d4ef894b2.jpg 1080w, /site-assets/cfee5c5d4ef894b2.jpg 1200w, /site-assets/cfee5c5d4ef894b2.jpg 1920w, /site-assets/cfee5c5d4ef894b2.jpg 2048w, /site-assets/cfee5c5d4ef894b2.jpg 3840w" src="/site-assets/cfee5c5d4ef894b2.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/v76a5od1xep-ec03dbc6b19302f9">Ekiwomereze</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kizitozavuga">kizito zavuga</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>8:35</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Ekiwomereze" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ekiwomereze" type="button" id="radix-_R_6felubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Mwefuge">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/f5f2e6656e4f5942.jpg 32w, /site-assets/f5f2e6656e4f5942.jpg 48w, /site-assets/f5f2e6656e4f5942.jpg 64w, /site-assets/f5f2e6656e4f5942.jpg 96w, /site-assets/1e29b24aae459d93.jpg 128w, /site-assets/1e29b24aae459d93.jpg 256w, /site-assets/dc3d98888cbdeb00.jpg 384w, /site-assets/dc3d98888cbdeb00.jpg 640w, /site-assets/dc3d98888cbdeb00.jpg 750w, /site-assets/dc3d98888cbdeb00.jpg 828w, /site-assets/dc3d98888cbdeb00.jpg 1080w, /site-assets/dc3d98888cbdeb00.jpg 1200w, /site-assets/dc3d98888cbdeb00.jpg 1920w, /site-assets/dc3d98888cbdeb00.jpg 2048w, /site-assets/dc3d98888cbdeb00.jpg 3840w" src="/site-assets/dc3d98888cbdeb00.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/uzrz7ixsvs4-30f3541aed6c14cc">Mwefuge</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/matialuyima">matia luyima</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>13:07</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Mwefuge" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Mwefuge" type="button" id="radix-_R_6gelubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Gwe Musika">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a098bfd1fe02ffb1.jpg 32w, /site-assets/a098bfd1fe02ffb1.jpg 48w, /site-assets/a098bfd1fe02ffb1.jpg 64w, /site-assets/a098bfd1fe02ffb1.jpg 96w, /site-assets/ffd8967b060a3447.jpg 128w, /site-assets/ffd8967b060a3447.jpg 256w, /site-assets/6be6138e28470c41.jpg 384w, /site-assets/6be6138e28470c41.jpg 640w, /site-assets/6be6138e28470c41.jpg 750w, /site-assets/6be6138e28470c41.jpg 828w, /site-assets/6be6138e28470c41.jpg 1080w, /site-assets/6be6138e28470c41.jpg 1200w, /site-assets/6be6138e28470c41.jpg 1920w, /site-assets/6be6138e28470c41.jpg 2048w, /site-assets/6be6138e28470c41.jpg 3840w" src="/site-assets/6be6138e28470c41.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/dudzxvodrkx-e4c0a877627951e4">Gwe Musika</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/livingstonekasozi">livingstone kasozi</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>9:45</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Gwe Musika" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Gwe Musika" type="button" id="radix-_R_6helubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ekijjankunene 3">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/9891158e8df50a11.jpg 32w, /site-assets/9891158e8df50a11.jpg 48w, /site-assets/9891158e8df50a11.jpg 64w, /site-assets/9891158e8df50a11.jpg 96w, /site-assets/cb86e78b9b4b5a9c.jpg 128w, /site-assets/cb86e78b9b4b5a9c.jpg 256w, /site-assets/e5eb121010472001.jpg 384w, /site-assets/e5eb121010472001.jpg 640w, /site-assets/e5eb121010472001.jpg 750w, /site-assets/e5eb121010472001.jpg 828w, /site-assets/e5eb121010472001.jpg 1080w, /site-assets/e5eb121010472001.jpg 1200w, /site-assets/e5eb121010472001.jpg 1920w, /site-assets/e5eb121010472001.jpg 2048w, /site-assets/e5eb121010472001.jpg 3840w" src="/site-assets/e5eb121010472001.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/si3vikriwte-f5b8c13748fd3243">Ekijjankunene 3</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/princejobpaulkafeero">prince job paul kafeero</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>11:26</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Ekijjankunene 3" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ekijjankunene 3" type="button" id="radix-_R_6ielubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Nagingo">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/7e56c35c81001e76.jpg 32w, /site-assets/7e56c35c81001e76.jpg 48w, /site-assets/7e56c35c81001e76.jpg 64w, /site-assets/7e56c35c81001e76.jpg 96w, /site-assets/4d2a2913167b5d3d.jpg 128w, /site-assets/4d2a2913167b5d3d.jpg 256w, /site-assets/6f76f703dfd9829c.jpg 384w, /site-assets/6f76f703dfd9829c.jpg 640w, /site-assets/6f76f703dfd9829c.jpg 750w, /site-assets/6f76f703dfd9829c.jpg 828w, /site-assets/6f76f703dfd9829c.jpg 1080w, /site-assets/6f76f703dfd9829c.jpg 1200w, /site-assets/6f76f703dfd9829c.jpg 1920w, /site-assets/6f76f703dfd9829c.jpg 2048w, /site-assets/6f76f703dfd9829c.jpg 3840w" src="/site-assets/6f76f703dfd9829c.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/9env4ffgvur-b54ec056100696ef">Nagingo</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/hermanbasudde">herman basudde</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>9:53</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Nagingo" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Nagingo" type="button" id="radix-_R_6jelubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Emmotoka Enkadde (Live)">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/ad499f91f52da520.jpg 32w, /site-assets/ad499f91f52da520.jpg 48w, /site-assets/ad499f91f52da520.jpg 64w, /site-assets/ad499f91f52da520.jpg 96w, /site-assets/53551784cb544c4b.jpg 128w, /site-assets/53551784cb544c4b.jpg 256w, /site-assets/f114e5d985e1eeae.jpg 384w, /site-assets/f114e5d985e1eeae.jpg 640w, /site-assets/f114e5d985e1eeae.jpg 750w, /site-assets/f114e5d985e1eeae.jpg 828w, /site-assets/f114e5d985e1eeae.jpg 1080w, /site-assets/f114e5d985e1eeae.jpg 1200w, /site-assets/f114e5d985e1eeae.jpg 1920w, /site-assets/f114e5d985e1eeae.jpg 2048w, /site-assets/f114e5d985e1eeae.jpg 3840w" src="/site-assets/f114e5d985e1eeae.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/aju226xbkzf-a4f7a5e7f3ed5d71">Emmotoka Enkadde (Live)</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/matialuyima">matia luyima</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>8:12</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Emmotoka Enkadde (Live)" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Emmotoka Enkadde (Live)" type="button" id="radix-_R_6kelubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Bandoga">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/624d8351521276ff.jpg 32w, /site-assets/624d8351521276ff.jpg 48w, /site-assets/624d8351521276ff.jpg 64w, /site-assets/624d8351521276ff.jpg 96w, /site-assets/d132a1ba5c038a84.jpg 128w, /site-assets/d132a1ba5c038a84.jpg 256w, /site-assets/0d0fb845bd0cece1.jpg 384w, /site-assets/0d0fb845bd0cece1.jpg 640w, /site-assets/0d0fb845bd0cece1.jpg 750w, /site-assets/0d0fb845bd0cece1.jpg 828w, /site-assets/0d0fb845bd0cece1.jpg 1080w, /site-assets/0d0fb845bd0cece1.jpg 1200w, /site-assets/0d0fb845bd0cece1.jpg 1920w, /site-assets/0d0fb845bd0cece1.jpg 2048w, /site-assets/0d0fb845bd0cece1.jpg 3840w" src="/site-assets/0d0fb845bd0cece1.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/xhapeucobvf-6e4b7ef5b7fd8a7a">Bandoga</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/hermanbasudde">herman basudde</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>8:23</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Bandoga" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Bandoga" type="button" id="radix-_R_6lelubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Nawulira Ngoma">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/add7d9e02cb5d66f.png 32w, /site-assets/add7d9e02cb5d66f.png 48w, /site-assets/add7d9e02cb5d66f.png 64w, /site-assets/add7d9e02cb5d66f.png 96w, /site-assets/47ead64d50707aa9.png 128w, /site-assets/47ead64d50707aa9.png 256w, /site-assets/454565c2ea1b2cee.png 384w, /site-assets/454565c2ea1b2cee.png 640w, /site-assets/454565c2ea1b2cee.png 750w, /site-assets/454565c2ea1b2cee.png 828w, /site-assets/454565c2ea1b2cee.png 1080w, /site-assets/454565c2ea1b2cee.png 1200w, /site-assets/454565c2ea1b2cee.png 1920w, /site-assets/454565c2ea1b2cee.png 2048w, /site-assets/454565c2ea1b2cee.png 3840w" src="/site-assets/454565c2ea1b2cee.png" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/jm0rranttx6-00143c7415a07955">Nawulira Ngoma</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/danmugula">dan mugula</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:33</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Nawulira Ngoma" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Nawulira Ngoma" type="button" id="radix-_R_6melubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Empalana Ne Fitina">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/962cad4b07c08e85.jpg 32w, /site-assets/962cad4b07c08e85.jpg 48w, /site-assets/962cad4b07c08e85.jpg 64w, /site-assets/962cad4b07c08e85.jpg 96w, /site-assets/6e2b17ddf93c8030.jpg 128w, /site-assets/6e2b17ddf93c8030.jpg 256w, /site-assets/16fbc32532fc65cb.jpg 384w, /site-assets/16fbc32532fc65cb.jpg 640w, /site-assets/16fbc32532fc65cb.jpg 750w, /site-assets/16fbc32532fc65cb.jpg 828w, /site-assets/16fbc32532fc65cb.jpg 1080w, /site-assets/16fbc32532fc65cb.jpg 1200w, /site-assets/16fbc32532fc65cb.jpg 1920w, /site-assets/16fbc32532fc65cb.jpg 2048w, /site-assets/16fbc32532fc65cb.jpg 3840w" src="/site-assets/16fbc32532fc65cb.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/hgwlolpmwjl-0fc294599d6844cd">Empalana Ne Fitina</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/livingstonekasozi">livingstone kasozi</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>7:26</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Empalana Ne Fitina" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Empalana Ne Fitina" type="button" id="radix-_R_6nelubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Tusuza Emyoyo">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a222544be6f65a34.jpg 32w, /site-assets/a222544be6f65a34.jpg 48w, /site-assets/a222544be6f65a34.jpg 64w, /site-assets/a222544be6f65a34.jpg 96w, /site-assets/4f60e4253f7a8edc.jpg 128w, /site-assets/4f60e4253f7a8edc.jpg 256w, /site-assets/94ee9f25d54aad4c.jpg 384w, /site-assets/94ee9f25d54aad4c.jpg 640w, /site-assets/94ee9f25d54aad4c.jpg 750w, /site-assets/94ee9f25d54aad4c.jpg 828w, /site-assets/94ee9f25d54aad4c.jpg 1080w, /site-assets/94ee9f25d54aad4c.jpg 1200w, /site-assets/94ee9f25d54aad4c.jpg 1920w, /site-assets/94ee9f25d54aad4c.jpg 2048w, /site-assets/94ee9f25d54aad4c.jpg 3840w" src="/site-assets/94ee9f25d54aad4c.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/rb1hxrdmi0w-3160057cb9ad07d8">Tusuza Emyoyo</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/princejobpaulkafeero">prince job paul kafeero</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>16:25</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Tusuza Emyoyo" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Tusuza Emyoyo" type="button" id="radix-_R_6oelubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Empisa Mukufirwa">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/08dd138f96de1949.jpg 32w, /site-assets/08dd138f96de1949.jpg 48w, /site-assets/08dd138f96de1949.jpg 64w, /site-assets/08dd138f96de1949.jpg 96w, /site-assets/bd635658ab0067c1.jpg 128w, /site-assets/bd635658ab0067c1.jpg 256w, /site-assets/ab5c3c13411f0164.jpg 384w, /site-assets/ab5c3c13411f0164.jpg 640w, /site-assets/ab5c3c13411f0164.jpg 750w, /site-assets/ab5c3c13411f0164.jpg 828w, /site-assets/ab5c3c13411f0164.jpg 1080w, /site-assets/ab5c3c13411f0164.jpg 1200w, /site-assets/ab5c3c13411f0164.jpg 1920w, /site-assets/ab5c3c13411f0164.jpg 2048w, /site-assets/ab5c3c13411f0164.jpg 3840w" src="/site-assets/ab5c3c13411f0164.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/h3hjg7iu40r-50cb85512f4f9194">Empisa Mukufirwa</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/matialuyima">matia luyima</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>6:27</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Empisa Mukufirwa" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Empisa Mukufirwa" type="button" id="radix-_R_6pelubsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                {loadedMore && importedMoreRows.map((row, index) => <li key={index} className="group flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-accent/60"><button className="relative size-12 shrink-0 overflow-hidden rounded-md" aria-label={row.play ?? "Play"}><img className="size-12 bg-muted object-cover" src={row.img ?? ""} alt="" loading="lazy" /></button><div className="min-w-0 flex-1">{row.links.map((link, n) => <a key={n} href={link.href} className={n === 0 ? "block truncate text-sm font-semibold capitalize hover:underline" : "block truncate text-xs text-muted-foreground capitalize"}>{link.text}</a>)}</div></li>)}</ol>
                <button className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 h-8 gap-1.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 self-center rounded-full px-6"} onClick={() => setLoadedMore(true)} hidden={loadedMore}>Load more</button>
              </div>
            </section>
          </article>
        </main>
        <footer className={"hidden \x62order-t \x62order-border \x62g-chrome \x6dd:\x62lock"}>
          <div className={"mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-muted-foreground \x73m:\x66lex-row \x73m:\x69tems-center \x73m:\x6austify-between"}>
            <p>© 2026 Binyanyanyanya. All rights reserved. Developed by RopaTech.</p>
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                <li>
                  <a className="transition-colors hover:text-foreground" href="/contact-us">Advertise</a>
                </li>
                <li>
                  <a className="transition-colors hover:text-foreground" href="/about">About Us</a>
                </li>
                <li>
                  <a className="transition-colors hover:text-foreground" href="/contact-us">Contact Us</a>
                </li>
                <li>
                  <a className="transition-colors hover:text-foreground" href="/disclaimer">Disclaimer</a>
                </li>
                <li>
                  <a className="transition-colors hover:text-foreground" href="/privacy-policy">Privacy</a>
                </li>
                <li>
                  <a className="transition-colors hover:text-foreground" href="/terms">Terms</a>
                </li>
              </ul>
            </nav>
          </div>
        </footer>
        <ImportedNavMain />
      </div>
      <section aria-label="Notifications alt+T" tabIndex={-1} aria-live="polite" aria-relevant="additions text" aria-atomic="false" />
      <ins style={{ display: "none" }}>
        <div style={{ borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", height: "0px", width: "0px", margin: "0px", padding: "0px", position: "relative", visibility: "visible", backgroundColor: "transparent", display: "inline-block" } as CSSProperties} id="aswift_0_host" />
      </ins>
      <div className={"fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 gap-4 rounded-xl \x62g-popover p-4 text-sm text-popover-foreground \x72ing-1 \x72ing-foreground/\x310 duration-100 \x6futline-none \x64ata-open:\x61nimate-in data-open:fade-in-0 data-open:zoom-in-95 \x64ata-closed:\x61nimate-out data-closed:fade-out-0 data-closed:zoom-out-95 sm:max-w-sm"} data-import-mobile-style={"0"} data-state={openMenu0 === "observed-0" ? "open" : ("open")} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot0.current = node; }} style={openMenu0 === "observed-0" ? { pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties : ({ pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1", display: "none" } as CSSProperties)} role="dialog" id="radix-_r_4m_" tabIndex={-1} aria-labelledby="radix-_r_4n_" aria-describedby="radix-_r_4o_" data-site-import-observed-popup="" data-site-import-responsive="556">
        <div className="flex flex-col gap-2">
          <h2 className={"\x66ont-heading text-base leading-none font-medium"} id="radix-_r_4n_">Sign in to like songs</h2>
          <p className={"text-sm text-muted-foreground *:[\x61]:\x75nderline *:[\x61]:\x75nderline-offset-3 *:[\x61]:\x68over:\x74ext-foreground"} id="radix-_r_4o_">Songs you like are saved to your Favorites, so you can find them again on any device.</p>
        </div>
        <div className="flex flex-col gap-2">
          <a className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62g-primary-solid text-primary-foreground \x68over:\x62g-primary-solid/\x385 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} data-variant="default" href="/account/login?__rdr=%2Fgenres%2Fkadongo-kamu">Sign in</a>
          <a className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} href="/account/register?__rdr=%2Fgenres%2Fkadongo-kamu">Create an account</a>
        </div>
        <button className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-7 rounded-[min(var(--radius-md),12px)] \x69n-data-[\x73lot=\x62utton-group]:\x72ounded-lg absolute top-2 right-2"} style={{ borderColor: "rgb(192, 42, 254)", boxShadow: "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.623184 0.194526 -0.210956 / 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px", outlineWidth: "1px" } as CSSProperties} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} type="button">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
          <span className={"\x73r-only"}>Close</span>
        </button>
      </div>
      <div className={"fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 gap-4 rounded-xl \x62g-popover p-4 text-sm text-popover-foreground \x72ing-1 \x72ing-foreground/\x310 duration-100 \x6futline-none \x64ata-open:\x61nimate-in data-open:fade-in-0 data-open:zoom-in-95 \x64ata-closed:\x61nimate-out data-closed:fade-out-0 data-closed:zoom-out-95 sm:max-w-sm"} data-state={openMenu0 === "observed-2" ? "open" : ("open")} hidden={openMenu0 === "observed-2" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-2" ? { pointerEvents: "auto" } : ({ pointerEvents: "auto", display: "none" })} role="dialog" id="radix-_r_4p_" tabIndex={-1} aria-labelledby="radix-_r_4q_" aria-describedby="radix-_r_4r_" data-site-import-observed-popup="">
        <div className="flex flex-col gap-2">
          <h2 className={"\x66ont-heading text-base leading-none font-medium"} id="radix-_r_4q_">Sign in to like songs</h2>
          <p className={"text-sm text-muted-foreground *:[\x61]:\x75nderline *:[\x61]:\x75nderline-offset-3 *:[\x61]:\x68over:\x74ext-foreground"} id="radix-_r_4r_">Songs you like are saved to your Favorites, so you can find them again on any device.</p>
        </div>
        <div className="flex flex-col gap-2">
          <a className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62g-primary-solid text-primary-foreground \x68over:\x62g-primary-solid/\x385 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} data-variant="default" href="/account/login?__rdr=%2Fgenres%2Fkadongo-kamu">Sign in</a>
          <a className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} href="/account/register?__rdr=%2Fgenres%2Fkadongo-kamu">Create an account</a>
        </div>
        <button className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-7 rounded-[min(var(--radius-md),12px)] \x69n-data-[\x73lot=\x62utton-group]:\x72ounded-lg absolute top-2 right-2"} style={{ borderColor: "rgb(192, 42, 254)", boxShadow: "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.623184 0.194526 -0.210956 / 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px", outlineWidth: "1px" } as CSSProperties} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} type="button">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
          <span className={"\x73r-only"}>Close</span>
        </button>
      </div>
    </>
  );
}

function ImportedHeader() {
  return (
    <header className={"sticky top-0 z-40 \x62order-b \x62order-border \x62g-chrome/\x395 pt-[env(safe-area-inset-top)] \x62ackdrop-blur \x73upports-[\x62ackdrop-filter]:\x62g-chrome/\x380"}>
      <div className={"mx-auto flex \x68-(\x2d-header-height) max-w-7xl items-center gap-4 px-4"}>
        <a className="flex shrink-0 items-center" aria-label="Binyanyanyanya home" href="/">
          <img className="h-9 w-auto" style={{ color: "transparent" }} alt="Binyanyanyanya" width={36} height={36} decoding="async" src={logoAsset.url} />
        </a>
        <nav className={"hidden \x6dd:\x62lock"} aria-label="Main">
          <ul className="flex items-center gap-1">
            <li>
              <a className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href="/discover">Discover</a>
            </li>
            <li>
              <a className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href="/top10">Top 10</a>
            </li>
            <li>
              <a className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href="/artists">Artists</a>
            </li>
            <li>
              <a className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground text-foreground" aria-current="page" href="/genres/kadongo-kamu">Kadongo Kamu</a>
            </li>
            <li>
              <a className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href="/buzz">Buzz</a>
            </li>
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <form className={"relative hidden \x6dd:\x62lock"} role="search" action="/search" method="get">
            <svg className={"pointer-events-none absolute top-1/2 left-3 size-4 \x2dtranslate-y-1/\x32 text-muted-foreground"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
            <input className={"h-9 w-56 rounded-full \x62order \x62order-input \x62g-background/\x360 pr-3 pl-9 text-sm \x70laceholder:\x74ext-muted-foreground \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-ring \x66ocus-visible:\x6futline-none lg:w-64"} placeholder="Search …" aria-label="Search music, artists and buzz" type="search" defaultValue="" name="q" />
          </form>
          <a className={"hidden rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground \x6cg:\x62lock"} href="https://distribution.ugatunes.com/">Distribution</a>
          <a className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 h-7 gap-1 px-2.5 text-[0.8rem] \x69n-data-[\x73lot=\x62utton-group]:\x72ounded-lg \x68as-data-[\x69con=\x69nline-end]:\x70r-1.\x35 \x68as-data-[\x69con=\x69nline-start]:\x70l-1.\x35 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-3.\x35 rounded-full"} href="/account/login?__rdr=%2Fgenres%2Fkadongo-kamu">Sign in</a>
        </div>
      </div>
    </header>
  );
}

function ImportedNavMain() {
  return (
    <nav className={"fixed \x69nset-x-0 bottom-0 z-40 \x62order-t \x62order-border \x62g-chrome/\x395 \x70b-(\x2d-safe-bottom) \x62ackdrop-blur \x6dd:\x68idden"} aria-label="Main">
      <ul className={"grid \x68-(\x2d-tabbar-height) grid-cols-4"}>
        <li>
          <a className="flex h-full flex-col items-center justify-center gap-0.5 text-[0.6875rem] font-medium text-muted-foreground transition-colors" href="/"><svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>Home</a>
        </li>
        <li>
          <a className="flex h-full flex-col items-center justify-center gap-0.5 text-[0.6875rem] font-medium text-muted-foreground transition-colors" href="/search"><svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>Search</a>
        </li>
        <li>
          <a className="flex h-full flex-col items-center justify-center gap-0.5 text-[0.6875rem] font-medium text-muted-foreground transition-colors" href="/artists"><svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><path d="M16 3.128a4 4 0 0 1 0 7.744" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><circle cx="9" cy="7" r="4" /></svg>Artists</a>
        </li>
        <li>
          <a className="flex h-full flex-col items-center justify-center gap-0.5 text-[0.6875rem] font-medium text-muted-foreground transition-colors" href="/discover"><svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /></svg>Discover</a>
        </li>
      </ul>
    </nav>
  );
}

function ImportedSongMenu({ children }: { children: ReactNode }) {
  return <DropdownMenu.Root><DropdownMenu.Trigger asChild>{children}</DropdownMenu.Trigger><DropdownMenu.Portal><DropdownMenu.Content align="end" sideOffset={4} className="z-50 min-w-32 overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10">
    <DropdownMenu.Item className="flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-none focus:bg-accent focus:text-accent-foreground"><svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 4 15 8-15 8z" /></svg>Play</DropdownMenu.Item>
    <DropdownMenu.Item className="flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-none focus:bg-accent focus:text-accent-foreground"><svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 5h13M3 12h8M3 19h13M18 9v6M15 12h6" /></svg>Add to queue</DropdownMenu.Item>
  </DropdownMenu.Content></DropdownMenu.Portal></DropdownMenu.Root>;
}

const importedMoreRows = [{"links": [{"text": "Akabimbi", "href": "/songs/O5dIm4YSrxM"}, {"text": "Gerald Kiweewa", "href": "/geraldkiwewa"}], "img": "", "text": "Akabimbi\nGerald Kiweewa\n5:01", "play": "Play Akabimbi"}, {"links": [{"text": "Ekigambo Byanfuna", "href": "/songs/w2NNJuUuFtb"}, {"text": "Prince Job Paul Kafeero", "href": "/princejobpaulkafeero"}], "img": "/site-assets/53014ade4cb5cfbc.jpg", "text": "Ekigambo Byanfuna\nPrince Job Paul Kafeero\n10:07", "play": "Play Ekigambo Byanfuna"}, {"links": [{"text": "Clementina", "href": "/songs/fqpGsL9zN7s"}, {"text": "Herman Basudde", "href": "/hermanbasudde"}], "img": "", "text": "Clementina\nHerman Basudde\n11:34", "play": "Play Clementina"}, {"links": [{"text": "Ebizibu By'ensi", "href": "/songs/d23ploRqNpe"}, {"text": "Prince Job Paul Kafeero", "href": "/princejobpaulkafeero"}], "img": "", "text": "Ebizibu By'ensi\nPrince Job Paul Kafeero\n9:39", "play": "Play Ebizibu By'ensi"}, {"links": [{"text": "Matia Ne Tiimu (Live)", "href": "/songs/4JaC1tLkDlz"}, {"text": "Matia Luyima", "href": "/matialuyima"}], "img": "", "text": "Matia Ne Tiimu (Live)\nMatia Luyima\n36:55", "play": "Play Matia Ne Tiimu (Live)"}, {"links": [{"text": "Embaga Ya Kasiru", "href": "/songs/KnG8HC6qCL9"}, {"text": "Kizito Zavuga", "href": "/kizitozavuga"}], "img": "/site-assets/71eea8858a76d185.jpg", "text": "Embaga Ya Kasiru\nKizito Zavuga\n5:35", "play": "Play Embaga Ya Kasiru"}, {"links": [{"text": "Walumbe Zaaya", "href": "/songs/JeVswhRMGLs"}, {"text": "Prince Job Paul Kafeero", "href": "/princejobpaulkafeero"}], "img": "", "text": "Walumbe Zaaya\nPrince Job Paul Kafeero\n11:47", "play": "Play Walumbe Zaaya"}, {"links": [{"text": "Teriba Ddogo", "href": "/songs/C5lNyJRTBpf"}, {"text": "Fred Sebatta", "href": "/fredsebatta"}], "img": "/site-assets/eb16e9561843fc19.jpg", "text": "Teriba Ddogo\nFred Sebatta\n7:09", "play": "Play Teriba Ddogo"}, {"links": [{"text": "Tuzze Okwenenya", "href": "/songs/jvTwY55Kz4j"}, {"text": "Fred Sebatta", "href": "/fredsebatta"}], "img": "/site-assets/5991d9b7143bf883.jpg", "text": "Tuzze Okwenenya\nFred Sebatta\n5:53", "play": "Play Tuzze Okwenenya"}, {"links": [{"text": "Amanyuka G'ensi", "href": "/songs/EmYumBtouec"}, {"text": "Kizito Zavuga", "href": "/kizitozavuga"}], "img": "", "text": "Amanyuka G'ensi\nKizito Zavuga\n6:32", "play": "Play Amanyuka G'ensi"}, {"links": [{"text": "Bwetada Ku Kifuuta", "href": "/songs/h0CchMCtFGc"}, {"text": "Matia Luyima", "href": "/matialuyima"}], "img": "", "text": "Bwetada Ku Kifuuta\nMatia Luyima\n21:12", "play": "Play Bwetada Ku Kifuuta"}, {"links": [{"text": "Enguzi", "href": "/songs/jwfwzNrQwHw"}, {"text": "Herman Basudde", "href": "/hermanbasudde"}], "img": "", "text": "Enguzi\nHerman Basudde\n11:01", "play": "Play Enguzi"}, {"links": [{"text": "Entalo", "href": "/songs/OT7leCIqoGm"}, {"text": "Kizito Zavuga", "href": "/kizitozavuga"}], "img": "", "text": "Entalo\nKizito Zavuga\n5:37", "play": "Play Entalo"}, {"links": [{"text": "Edduma Ly'embaga", "href": "/songs/S4hIXIvo7O7"}, {"text": "Prince Job Paul Kafeero", "href": "/princejobpaulkafeero"}], "img": "", "text": "Edduma Ly'embaga\nPrince Job Paul Kafeero\n11:46", "play": "Play Edduma Ly'embaga"}, {"links": [{"text": "Atakutta Byansi", "href": "/songs/sXEFtZwskbl"}, {"text": "Matia Luyima", "href": "/matialuyima"}], "img": "", "text": "Atakutta Byansi\nMatia Luyima\n6:33", "play": "Play Atakutta Byansi"}, {"links": [{"text": "Ensi Etawanya", "href": "/songs/F9CBpdLan1W"}, {"text": "Prince Job Paul Kafeero", "href": "/princejobpaulkafeero"}], "img": "", "text": "Ensi Etawanya\nPrince Job Paul Kafeero\n8:51", "play": "Play Ensi Etawanya"}, {"links": [{"text": "Ekitone Kyo'kuyimba", "href": "/songs/2RqLtPN5Hk5"}, {"text": "Matia Luyima", "href": "/matialuyima"}], "img": "", "text": "Ekitone Kyo'kuyimba\nMatia Luyima\n6:42", "play": "Play Ekitone Kyo'kuyimba"}, {"links": [{"text": "Bansiba Dole", "href": "/songs/kCe9jyXIWok"}, {"text": "Kizito Zavuga", "href": "/kizitozavuga"}], "img": "", "text": "Bansiba Dole\nKizito Zavuga\n4:06", "play": "Play Bansiba Dole"}, {"links": [{"text": "Mwami Tonjeeza", "href": "/songs/DVLXOqclSwQ"}, {"text": "Herman Basudde", "href": "/hermanbasudde"}], "img": "", "text": "Mwami Tonjeeza\nHerman Basudde\n9:19", "play": "Play Mwami Tonjeeza"}, {"links": [{"text": "Nantabulilirwa", "href": "/songs/aEs7SZ9gLX7"}, {"text": "Prince Job Paul Kafeero", "href": "/princejobpaulkafeero"}], "img": "", "text": "Nantabulilirwa\nPrince Job Paul Kafeero\n12:05", "play": "Play Nantabulilirwa"}, {"links": [{"text": "Olulimi Oluganda", "href": "/songs/HgUyBOxl4w6"}, {"text": "Herman Basudde", "href": "/hermanbasudde"}], "img": "", "text": "Olulimi Oluganda\nHerman Basudde\n10:00", "play": "Play Olulimi Oluganda"}];
