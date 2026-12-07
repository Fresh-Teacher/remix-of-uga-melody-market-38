import logoAsset from "@/assets/binyanyanyanya-logo.png.asset.json";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import type { ReactNode, CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/top10.css?raw";

export const Route = createFileRoute("/top10")({
  beforeLoad: () => { throw redirect({ to: '/', statusCode: 301 }); },
  head: () => ({ meta: [{"title": "Top 10 Music Charts — Binyanyanyanya"}, {"name": "description", "content": "Explore the Top 10 Ugandan music charts and popular tracks on Binyanyanyanya."}, {"property": "og:title", "content": "Top 10 Music Charts — Binyanyanyanya"}, {"property": "og:description", "content": "Explore the Top 10 Ugandan music charts and popular tracks on Binyanyanyanya."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "i5sUPG_variable", "lang": "en" }, body: { "className": "\x6din-h-dvh", "data-site-import-popup-incomplete": "limit" } } },
  component: Index,
});

function Index() {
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
          <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-10 py-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="flex min-w-0 flex-col gap-10">
              <header className="flex flex-col gap-3 px-4">
                <p className="text-xs font-semibold tracking-widest text-highlight uppercase">Top 10 countdown</p>
                <h1 className="text-3xl font-bold md:text-4xl">Music Charts</h1>
                <div>
                  <button className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62g-primary-solid text-primary-foreground \x68over:\x62g-primary-solid/\x385 gap-1.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 rounded-full px-6 text-base"} data-variant="default"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /></svg>Play</button>
                </div>
              </header>
              <section className="px-2" aria-label="Top 10">
                <ol className="flex flex-col" aria-label="Top 10 songs">
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <span className="w-6 shrink-0 text-center text-base font-bold text-muted-foreground tabular-nums">1</span>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Dera">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/874ef224a3313b10.jpg 32w, /site-assets/874ef224a3313b10.jpg 48w, /site-assets/874ef224a3313b10.jpg 64w, /site-assets/874ef224a3313b10.jpg 96w, /site-assets/556374b9d686b6ba.jpg 128w, /site-assets/556374b9d686b6ba.jpg 256w, /site-assets/012651c25308234a.jpg 384w, /site-assets/012651c25308234a.jpg 640w, /site-assets/012651c25308234a.jpg 750w, /site-assets/012651c25308234a.jpg 828w, /site-assets/012651c25308234a.jpg 1080w, /site-assets/012651c25308234a.jpg 1200w, /site-assets/012651c25308234a.jpg 1920w, /site-assets/012651c25308234a.jpg 2048w, /site-assets/012651c25308234a.jpg 3840w" src="/site-assets/012651c25308234a.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/krtnya1kvgo-3904b678faeabc97">Dera</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/luttyneika256">lutty neika</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:51</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-label="Like Dera" aria-haspopup="dialog" aria-controls="radix-_r_3c_">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Dera" type="button" id="radix-_R_639bsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <span className="w-6 shrink-0 text-center text-base font-bold text-muted-foreground tabular-nums">2</span>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Late ft Oma Afrikana">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/91ce6f93269661b9.jpg 32w, /site-assets/91ce6f93269661b9.jpg 48w, /site-assets/91ce6f93269661b9.jpg 64w, /site-assets/91ce6f93269661b9.jpg 96w, /site-assets/e4019a2776749d0b.jpg 128w, /site-assets/e4019a2776749d0b.jpg 256w, /site-assets/c24ae8b54f8ee02b.jpg 384w, /site-assets/c24ae8b54f8ee02b.jpg 640w, /site-assets/c24ae8b54f8ee02b.jpg 750w, /site-assets/c24ae8b54f8ee02b.jpg 828w, /site-assets/c24ae8b54f8ee02b.jpg 1080w, /site-assets/c24ae8b54f8ee02b.jpg 1200w, /site-assets/c24ae8b54f8ee02b.jpg 1920w, /site-assets/c24ae8b54f8ee02b.jpg 2048w, /site-assets/c24ae8b54f8ee02b.jpg 3840w" src="/site-assets/c24ae8b54f8ee02b.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/w13mrt0dzpj-3918d0a45847a555">Late ft Oma Afrikana</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/ugaboys">ugaboys</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:08</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-expanded={openMenu0 === "observed-2"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-2" ? null : "observed-2"); }} type="button" aria-label="Like Late ft Oma Afrikana" aria-haspopup="dialog" aria-controls="radix-_r_3f_">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Late ft Oma Afrikana" type="button" id="radix-_R_659bsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <span className="w-6 shrink-0 text-center text-base font-bold text-muted-foreground tabular-nums">3</span>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Nassolo">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/e48e4359edaf7d23.jpg 32w, /site-assets/e48e4359edaf7d23.jpg 48w, /site-assets/e48e4359edaf7d23.jpg 64w, /site-assets/e48e4359edaf7d23.jpg 96w, /site-assets/4e67bef10057f154.jpg 128w, /site-assets/4e67bef10057f154.jpg 256w, /site-assets/d07478de6a3ee0db.jpg 384w, /site-assets/d07478de6a3ee0db.jpg 640w, /site-assets/d07478de6a3ee0db.jpg 750w, /site-assets/d07478de6a3ee0db.jpg 828w, /site-assets/d07478de6a3ee0db.jpg 1080w, /site-assets/d07478de6a3ee0db.jpg 1200w, /site-assets/d07478de6a3ee0db.jpg 1920w, /site-assets/d07478de6a3ee0db.jpg 2048w, /site-assets/d07478de6a3ee0db.jpg 3840w" src="/site-assets/d07478de6a3ee0db.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/tg8dlnmlb2p-c08f124223027f4e">Nassolo</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kingsaha">king saha</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:05</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Nassolo" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Nassolo" type="button" id="radix-_R_679bsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <span className="w-6 shrink-0 text-center text-base font-bold text-muted-foreground tabular-nums">4</span>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play No Kissing">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/bd2b512e4633518c.jpg 32w, /site-assets/bd2b512e4633518c.jpg 48w, /site-assets/bd2b512e4633518c.jpg 64w, /site-assets/bd2b512e4633518c.jpg 96w, /site-assets/387b49e004abffd7.jpg 128w, /site-assets/387b49e004abffd7.jpg 256w, /site-assets/5396746ddddf56d0.jpg 384w, /site-assets/5396746ddddf56d0.jpg 640w, /site-assets/5396746ddddf56d0.jpg 750w, /site-assets/5396746ddddf56d0.jpg 828w, /site-assets/5396746ddddf56d0.jpg 1080w, /site-assets/5396746ddddf56d0.jpg 1200w, /site-assets/5396746ddddf56d0.jpg 1920w, /site-assets/5396746ddddf56d0.jpg 2048w, /site-assets/5396746ddddf56d0.jpg 3840w" src="/site-assets/5396746ddddf56d0.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/xc52txbd8l0-cf563902fdc141ce">No Kissing</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/tracymirembe">tracy melon</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:15</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like No Kissing" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for No Kissing" type="button" id="radix-_R_699bsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <span className="w-6 shrink-0 text-center text-base font-bold text-muted-foreground tabular-nums">5</span>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ebyadala">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/9dbe5379f9a6918b.jpg 32w, /site-assets/9dbe5379f9a6918b.jpg 48w, /site-assets/9dbe5379f9a6918b.jpg 64w, /site-assets/9dbe5379f9a6918b.jpg 96w, /site-assets/9232f489872a0117.jpg 128w, /site-assets/9232f489872a0117.jpg 256w, /site-assets/118a43d266722ed3.jpg 384w, /site-assets/118a43d266722ed3.jpg 640w, /site-assets/118a43d266722ed3.jpg 750w, /site-assets/118a43d266722ed3.jpg 828w, /site-assets/118a43d266722ed3.jpg 1080w, /site-assets/118a43d266722ed3.jpg 1200w, /site-assets/118a43d266722ed3.jpg 1920w, /site-assets/118a43d266722ed3.jpg 2048w, /site-assets/118a43d266722ed3.jpg 3840w" src="/site-assets/118a43d266722ed3.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/kckahbuw06j-1f16167fa4228cf6">Ebyadala</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/josechameleone">jose chameleone</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:25</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Ebyadala" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ebyadala" type="button" id="radix-_R_6b9bsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <span className="w-6 shrink-0 text-center text-base font-bold text-muted-foreground tabular-nums">6</span>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Mpulunguse">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/5ce20810461afd95.jpg 32w, /site-assets/5ce20810461afd95.jpg 48w, /site-assets/5ce20810461afd95.jpg 64w, /site-assets/5ce20810461afd95.jpg 96w, /site-assets/7d1878745dd454ce.jpg 128w, /site-assets/7d1878745dd454ce.jpg 256w, /site-assets/1d923916cca0896f.jpg 384w, /site-assets/1d923916cca0896f.jpg 640w, /site-assets/1d923916cca0896f.jpg 750w, /site-assets/1d923916cca0896f.jpg 828w, /site-assets/1d923916cca0896f.jpg 1080w, /site-assets/1d923916cca0896f.jpg 1200w, /site-assets/1d923916cca0896f.jpg 1920w, /site-assets/1d923916cca0896f.jpg 2048w, /site-assets/1d923916cca0896f.jpg 3840w" src="/site-assets/1d923916cca0896f.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/fupq1syanfn-d7754b9b95b6e078">Mpulunguse</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/diananalubega">diana nalubega</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:23</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Mpulunguse" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Mpulunguse" type="button" id="radix-_R_6d9bsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <span className="w-6 shrink-0 text-center text-base font-bold text-muted-foreground tabular-nums">7</span>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Wendi">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/606a3d1d38859a9f.jpg 32w, /site-assets/606a3d1d38859a9f.jpg 48w, /site-assets/606a3d1d38859a9f.jpg 64w, /site-assets/606a3d1d38859a9f.jpg 96w, /site-assets/d0263abcecf1a758.jpg 128w, /site-assets/d0263abcecf1a758.jpg 256w, /site-assets/3c3ea3c3ecdaa55b.jpg 384w, /site-assets/3c3ea3c3ecdaa55b.jpg 640w, /site-assets/3c3ea3c3ecdaa55b.jpg 750w, /site-assets/3c3ea3c3ecdaa55b.jpg 828w, /site-assets/3c3ea3c3ecdaa55b.jpg 1080w, /site-assets/3c3ea3c3ecdaa55b.jpg 1200w, /site-assets/3c3ea3c3ecdaa55b.jpg 1920w, /site-assets/3c3ea3c3ecdaa55b.jpg 2048w, /site-assets/3c3ea3c3ecdaa55b.jpg 3840w" src="/site-assets/3c3ea3c3ecdaa55b.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ckwghwxihqd-4e9ad6069b29255a">Wendi</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/shawa">shawa</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:17</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Wendi" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Wendi" type="button" id="radix-_R_6f9bsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <span className="w-6 shrink-0 text-center text-base font-bold text-muted-foreground tabular-nums">8</span>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Sing Fi Di Gyal Dem">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/df9217c101748b38.jpg 32w, /site-assets/df9217c101748b38.jpg 48w, /site-assets/df9217c101748b38.jpg 64w, /site-assets/df9217c101748b38.jpg 96w, /site-assets/9e79334b621e22ac.jpg 128w, /site-assets/9e79334b621e22ac.jpg 256w, /site-assets/2d095fcec064e232.jpg 384w, /site-assets/2d095fcec064e232.jpg 640w, /site-assets/2d095fcec064e232.jpg 750w, /site-assets/2d095fcec064e232.jpg 828w, /site-assets/2d095fcec064e232.jpg 1080w, /site-assets/2d095fcec064e232.jpg 1200w, /site-assets/2d095fcec064e232.jpg 1920w, /site-assets/2d095fcec064e232.jpg 2048w, /site-assets/2d095fcec064e232.jpg 3840w" src="/site-assets/2d095fcec064e232.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/wgnmvjk01uk-5482f91555c64728">Sing Fi Di Gyal Dem</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/markdaurban">mark da urban</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:32</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Sing Fi Di Gyal Dem" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Sing Fi Di Gyal Dem" type="button" id="radix-_R_6h9bsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <span className="w-6 shrink-0 text-center text-base font-bold text-muted-foreground tabular-nums">9</span>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Munoonye remix ft King Saha">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/27cc87eabf220c5f.jpg 32w, /site-assets/27cc87eabf220c5f.jpg 48w, /site-assets/27cc87eabf220c5f.jpg 64w, /site-assets/27cc87eabf220c5f.jpg 96w, /site-assets/075fa25d3b8a6b62.jpg 128w, /site-assets/075fa25d3b8a6b62.jpg 256w, /site-assets/352e933abac71c1c.jpg 384w, /site-assets/352e933abac71c1c.jpg 640w, /site-assets/352e933abac71c1c.jpg 750w, /site-assets/352e933abac71c1c.jpg 828w, /site-assets/352e933abac71c1c.jpg 1080w, /site-assets/352e933abac71c1c.jpg 1200w, /site-assets/352e933abac71c1c.jpg 1920w, /site-assets/352e933abac71c1c.jpg 2048w, /site-assets/352e933abac71c1c.jpg 3840w" src="/site-assets/352e933abac71c1c.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/vehxl7lgtvl-a315b844c7853dbf">Munoonye remix ft King Saha</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/feffebussimusic">feffe bussi</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>4:15</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Munoonye remix ft King Saha" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Munoonye remix ft King Saha" type="button" id="radix-_R_6j9bsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                  <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                    <span className="w-6 shrink-0 text-center text-base font-bold text-muted-foreground tabular-nums">10</span>
                    <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Baaa remix ft Warden Kartel">
                      <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a7fa693fa683f7ba.jpg 32w, /site-assets/a7fa693fa683f7ba.jpg 48w, /site-assets/a7fa693fa683f7ba.jpg 64w, /site-assets/a7fa693fa683f7ba.jpg 96w, /site-assets/fea007bb3dd8a9a2.jpg 128w, /site-assets/fea007bb3dd8a9a2.jpg 256w, /site-assets/0edff88925059823.jpg 384w, /site-assets/0edff88925059823.jpg 640w, /site-assets/0edff88925059823.jpg 750w, /site-assets/0edff88925059823.jpg 828w, /site-assets/0edff88925059823.jpg 1080w, /site-assets/0edff88925059823.jpg 1200w, /site-assets/0edff88925059823.jpg 1920w, /site-assets/0edff88925059823.jpg 2048w, /site-assets/0edff88925059823.jpg 3840w" src="/site-assets/0edff88925059823.jpg" />
                      <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                        <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                        </svg>
                      </span>
                    </button>
                    <div className="min-w-0 flex-1">
                      <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/uo5l2wimonv-7d31ac104d095990">Baaa remix ft Warden Kartel</a>
                      <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/fikfameica">fik fameica</a>
                    </div>
                    <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:20</span>
                    <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Baaa remix ft Warden Kartel" aria-haspopup="dialog">
                      <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                      </svg>
                    </button>
                    <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Baaa remix ft Warden Kartel" type="button" id="radix-_R_6l9bsnl5tbb_" aria-haspopup="menu">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="1" />
                        <circle cx="19" cy="12" r="1" />
                        <circle cx="5" cy="12" r="1" />
                      </svg>
                    </button></ImportedSongMenu>
                  </li>
                </ol>
              </section>
              <ImportedSectionPopularTracks />
            </div>
            <ImportedAsideNewEntries />
          </div>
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
      <div className={"fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 gap-4 rounded-xl \x62g-popover p-4 text-sm text-popover-foreground \x72ing-1 \x72ing-foreground/\x310 duration-100 \x6futline-none \x64ata-open:\x61nimate-in data-open:fade-in-0 data-open:zoom-in-95 \x64ata-closed:\x61nimate-out data-closed:fade-out-0 data-closed:zoom-out-95 sm:max-w-sm"} data-state={openMenu0 === "observed-0" ? "open" : ("open")} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot0.current = node; }} style={openMenu0 === "observed-0" ? { pointerEvents: "auto" } : ({ pointerEvents: "auto", display: "none" })} role="dialog" id="radix-_r_3c_" tabIndex={-1} aria-labelledby="radix-_r_3d_" aria-describedby="radix-_r_3e_" data-site-import-observed-popup="">
        <div className="flex flex-col gap-2">
          <h2 className={"\x66ont-heading text-base leading-none font-medium"} id="radix-_r_3d_">Sign in to like songs</h2>
          <p className={"text-sm text-muted-foreground *:[\x61]:\x75nderline *:[\x61]:\x75nderline-offset-3 *:[\x61]:\x68over:\x74ext-foreground"} id="radix-_r_3e_">Songs you like are saved to your Favorites, so you can find them again on any device.</p>
        </div>
        <div className="flex flex-col gap-2">
          <a className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62g-primary-solid text-primary-foreground \x68over:\x62g-primary-solid/\x385 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} data-variant="default" href="/account/login?__rdr=%2Ftop10">Sign in</a>
          <a className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} href="/account/register?__rdr=%2Ftop10">Create an account</a>
        </div>
        <button className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-7 rounded-[min(var(--radius-md),12px)] \x69n-data-[\x73lot=\x62utton-group]:\x72ounded-lg absolute top-2 right-2"} style={{ borderColor: "rgb(192, 42, 254)", boxShadow: "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.623184 0.194526 -0.210956 / 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px", outlineWidth: "1px" } as CSSProperties} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} type="button">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
          <span className={"\x73r-only"}>Close</span>
        </button>
      </div>
      <div className={"fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 gap-4 rounded-xl \x62g-popover p-4 text-sm text-popover-foreground \x72ing-1 \x72ing-foreground/\x310 duration-100 \x6futline-none \x64ata-open:\x61nimate-in data-open:fade-in-0 data-open:zoom-in-95 \x64ata-closed:\x61nimate-out data-closed:fade-out-0 data-closed:zoom-out-95 sm:max-w-sm"} data-import-mobile-style={"0"} data-state={openMenu0 === "observed-2" ? "open" : ("open")} hidden={openMenu0 === "observed-2" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-2" ? { pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties : ({ pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1", display: "none" } as CSSProperties)} role="dialog" id="radix-_r_3f_" tabIndex={-1} aria-labelledby="radix-_r_3g_" aria-describedby="radix-_r_3h_" data-site-import-observed-popup="" data-site-import-responsive="659">
        <div className="flex flex-col gap-2">
          <h2 className={"\x66ont-heading text-base leading-none font-medium"} id="radix-_r_3g_">Sign in to like songs</h2>
          <p className={"text-sm text-muted-foreground *:[\x61]:\x75nderline *:[\x61]:\x75nderline-offset-3 *:[\x61]:\x68over:\x74ext-foreground"} id="radix-_r_3h_">Songs you like are saved to your Favorites, so you can find them again on any device.</p>
        </div>
        <div className="flex flex-col gap-2">
          <a className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62g-primary-solid text-primary-foreground \x68over:\x62g-primary-solid/\x385 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} data-variant="default" href="/account/login?__rdr=%2Ftop10">Sign in</a>
          <a className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} href="/account/register?__rdr=%2Ftop10">Create an account</a>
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
              <a className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground text-foreground" aria-current="page" href="/top10">Top 10</a>
            </li>
            <li>
              <a className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href="/artists">Artists</a>
            </li>
            <li>
              <a className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href="/genres/kadongo-kamu">Kadongo Kamu</a>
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
          <a className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 h-7 gap-1 px-2.5 text-[0.8rem] \x69n-data-[\x73lot=\x62utton-group]:\x72ounded-lg \x68as-data-[\x69con=\x69nline-end]:\x70r-1.\x35 \x68as-data-[\x69con=\x69nline-start]:\x70l-1.\x35 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-3.\x35 rounded-full"} href="/account/login?__rdr=%2Ftop10">Sign in</a>
        </div>
      </div>
    </header>
  );
}

function ImportedSectionPopularTracks() {
  return (
    <section className="flex flex-col gap-3" aria-labelledby="shelf-popular-tracks">
      <div className="flex items-end justify-between gap-4 px-4">
        <h2 className="text-lg font-bold md:text-xl" id="shelf-popular-tracks">Popular Tracks</h2>
        <a className="flex shrink-0 items-center gap-0.5 text-sm text-muted-foreground hover:text-foreground" href="/discover#popular">See all <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></a>
      </div>
      <ul className={"flex \x73nap-x \x73nap-mandatory \x73croll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none]"}>
        <li className={"w-36 shrink-0 \x73nap-start sm:w-40 lg:w-44 [\x75l.\x67rid_&]:\x77-auto"}>
          <div className="group flex w-full flex-col gap-2">
            <div className="relative">
              <a aria-hidden="true" href="/songs/s0a4iyrcihn-2f1cf225c83c377e" tabIndex={-1}>
                <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/00a1330802dd7383.jpg 256w, /site-assets/e0628d3071b95890.jpg 384w, /site-assets/e0628d3071b95890.jpg 640w, /site-assets/e0628d3071b95890.jpg 750w, /site-assets/e0628d3071b95890.jpg 828w, /site-assets/e0628d3071b95890.jpg 1080w, /site-assets/e0628d3071b95890.jpg 1200w, /site-assets/e0628d3071b95890.jpg 1920w, /site-assets/e0628d3071b95890.jpg 2048w, /site-assets/e0628d3071b95890.jpg 3840w" src="/site-assets/e0628d3071b95890.jpg" />
              </a>
              <button className={"absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full \x62g-primary-solid text-white \x73hadow-lg transition \x6dd:\x74ranslate-y-1 md:opacity-0 \x6dd:\x67roup-focus-within:\x74ranslate-y-0 \x6dd:\x67roup-focus-within:\x6fpacity-100 \x6dd:\x67roup-hover:\x74ranslate-y-0 \x6dd:\x67roup-hover:\x6fpacity-100"} type="button" aria-label="Play Anaconda Ft Bravion Mc">
                <svg className={"size-5 \x74ranslate-x-px"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </button>
            </div>
            <div className="flex items-start gap-1">
              <div className="min-w-0 flex-1">
                <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/s0a4iyrcihn-2f1cf225c83c377e">Anaconda Ft Bravion Mc</a>
                <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/luttyneika256">lutty neika</a>
              </div>
              <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 shrink-0 rounded-full text-muted-foreground -mt-1 -mr-2 size-9"} aria-label="More options for Anaconda Ft Bravion Mc" type="button" id="radix-_R_18dpbsnl5tbb_" aria-haspopup="menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button></ImportedSongMenu>
            </div>
          </div>
        </li>
        <li className={"w-36 shrink-0 \x73nap-start sm:w-40 lg:w-44 [\x75l.\x67rid_&]:\x77-auto"}>
          <div className="group flex w-full flex-col gap-2">
            <div className="relative">
              <a aria-hidden="true" href="/songs/y1qpbwdilta-77d03498cfb07a83" tabIndex={-1}>
                <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/130704ae9e8686f7.jpg 256w, /site-assets/62640d46d7b76e3a.jpg 384w, /site-assets/62640d46d7b76e3a.jpg 640w, /site-assets/62640d46d7b76e3a.jpg 750w, /site-assets/62640d46d7b76e3a.jpg 828w, /site-assets/62640d46d7b76e3a.jpg 1080w, /site-assets/62640d46d7b76e3a.jpg 1200w, /site-assets/62640d46d7b76e3a.jpg 1920w, /site-assets/62640d46d7b76e3a.jpg 2048w, /site-assets/62640d46d7b76e3a.jpg 3840w" src="/site-assets/62640d46d7b76e3a.jpg" />
              </a>
              <button className={"absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full \x62g-primary-solid text-white \x73hadow-lg transition \x6dd:\x74ranslate-y-1 md:opacity-0 \x6dd:\x67roup-focus-within:\x74ranslate-y-0 \x6dd:\x67roup-focus-within:\x6fpacity-100 \x6dd:\x67roup-hover:\x74ranslate-y-0 \x6dd:\x67roup-hover:\x6fpacity-100"} type="button" aria-label="Play Kabadazo">
                <svg className={"size-5 \x74ranslate-x-px"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </button>
            </div>
            <div className="flex items-start gap-1">
              <div className="min-w-0 flex-1">
                <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/y1qpbwdilta-77d03498cfb07a83">Kabadazo</a>
                <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/biswankaug">biswanka</a>
              </div>
              <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 shrink-0 rounded-full text-muted-foreground -mt-1 -mr-2 size-9"} aria-label="More options for Kabadazo" type="button" id="radix-_R_18lpbsnl5tbb_" aria-haspopup="menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button></ImportedSongMenu>
            </div>
          </div>
        </li>
        <li className={"w-36 shrink-0 \x73nap-start sm:w-40 lg:w-44 [\x75l.\x67rid_&]:\x77-auto"}>
          <div className="group flex w-full flex-col gap-2">
            <div className="relative">
              <a aria-hidden="true" href="/songs/eldzdmzwmiw-aa42c7721e06af67" tabIndex={-1}>
                <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/ec5f42bc7f234361.jpg 256w, /site-assets/a6b465f64c1ec362.jpg 384w, /site-assets/a6b465f64c1ec362.jpg 640w, /site-assets/a6b465f64c1ec362.jpg 750w, /site-assets/a6b465f64c1ec362.jpg 828w, /site-assets/a6b465f64c1ec362.jpg 1080w, /site-assets/a6b465f64c1ec362.jpg 1200w, /site-assets/a6b465f64c1ec362.jpg 1920w, /site-assets/a6b465f64c1ec362.jpg 2048w, /site-assets/a6b465f64c1ec362.jpg 3840w" src="/site-assets/a6b465f64c1ec362.jpg" />
              </a>
              <button className={"absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full \x62g-primary-solid text-white \x73hadow-lg transition \x6dd:\x74ranslate-y-1 md:opacity-0 \x6dd:\x67roup-focus-within:\x74ranslate-y-0 \x6dd:\x67roup-focus-within:\x6fpacity-100 \x6dd:\x67roup-hover:\x74ranslate-y-0 \x6dd:\x67roup-hover:\x6fpacity-100"} type="button" aria-label="Play Sam Wange ft Sheebah">
                <svg className={"size-5 \x74ranslate-x-px"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </button>
            </div>
            <div className="flex items-start gap-1">
              <div className="min-w-0 flex-1">
                <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/eldzdmzwmiw-aa42c7721e06af67">Sam Wange ft Sheebah</a>
                <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/daddyandre">daddy andre</a>
              </div>
              <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 shrink-0 rounded-full text-muted-foreground -mt-1 -mr-2 size-9"} aria-label="More options for Sam Wange ft Sheebah" type="button" id="radix-_R_18tpbsnl5tbb_" aria-haspopup="menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button></ImportedSongMenu>
            </div>
          </div>
        </li>
        <li className={"w-36 shrink-0 \x73nap-start sm:w-40 lg:w-44 [\x75l.\x67rid_&]:\x77-auto"}>
          <div className="group flex w-full flex-col gap-2">
            <div className="relative">
              <a aria-hidden="true" href="/songs/9mj3pocn7sr-4c30ccefdab75dac" tabIndex={-1}>
                <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/d06c1c03008bb018.jpg 256w, /site-assets/f5ef842e1754b32a.jpg 384w, /site-assets/f5ef842e1754b32a.jpg 640w, /site-assets/f5ef842e1754b32a.jpg 750w, /site-assets/f5ef842e1754b32a.jpg 828w, /site-assets/f5ef842e1754b32a.jpg 1080w, /site-assets/f5ef842e1754b32a.jpg 1200w, /site-assets/f5ef842e1754b32a.jpg 1920w, /site-assets/f5ef842e1754b32a.jpg 2048w, /site-assets/f5ef842e1754b32a.jpg 3840w" src="/site-assets/f5ef842e1754b32a.jpg" />
              </a>
              <button className={"absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full \x62g-primary-solid text-white \x73hadow-lg transition \x6dd:\x74ranslate-y-1 md:opacity-0 \x6dd:\x67roup-focus-within:\x74ranslate-y-0 \x6dd:\x67roup-focus-within:\x6fpacity-100 \x6dd:\x67roup-hover:\x74ranslate-y-0 \x6dd:\x67roup-hover:\x6fpacity-100"} type="button" aria-label={"Play Nassanga remix ft Eddy Kenzo, Winnie Nwagi, Lil Pazo & Weasel"}>
                <svg className={"size-5 \x74ranslate-x-px"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </button>
            </div>
            <div className="flex items-start gap-1">
              <div className="min-w-0 flex-1">
                <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/9mj3pocn7sr-4c30ccefdab75dac">Nassanga remix ft Eddy Kenzo, Winnie Nwagi, Lil Pazo &amp; Weasel</a>
                <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/khalifahaganaga">khalifah aganaga</a>
              </div>
              <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 shrink-0 rounded-full text-muted-foreground -mt-1 -mr-2 size-9"} aria-label={"More options for Nassanga remix ft Eddy Kenzo, Winnie Nwagi, Lil Pazo & Weasel"} type="button" id="radix-_R_195pbsnl5tbb_" aria-haspopup="menu" aria-expanded="false" data-state="closed">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button>
            </div>
          </div>
        </li>
        <li className={"w-36 shrink-0 \x73nap-start sm:w-40 lg:w-44 [\x75l.\x67rid_&]:\x77-auto"}>
          <div className="group flex w-full flex-col gap-2">
            <div className="relative">
              <a aria-hidden="true" href="/songs/fupq1syanfn-d7754b9b95b6e078" tabIndex={-1}>
                <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/7d1878745dd454ce.jpg 256w, /site-assets/1d923916cca0896f.jpg 384w, /site-assets/1d923916cca0896f.jpg 640w, /site-assets/1d923916cca0896f.jpg 750w, /site-assets/1d923916cca0896f.jpg 828w, /site-assets/1d923916cca0896f.jpg 1080w, /site-assets/1d923916cca0896f.jpg 1200w, /site-assets/1d923916cca0896f.jpg 1920w, /site-assets/1d923916cca0896f.jpg 2048w, /site-assets/1d923916cca0896f.jpg 3840w" src="/site-assets/1d923916cca0896f.jpg" />
              </a>
              <button className={"absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full \x62g-primary-solid text-white \x73hadow-lg transition \x6dd:\x74ranslate-y-1 md:opacity-0 \x6dd:\x67roup-focus-within:\x74ranslate-y-0 \x6dd:\x67roup-focus-within:\x6fpacity-100 \x6dd:\x67roup-hover:\x74ranslate-y-0 \x6dd:\x67roup-hover:\x6fpacity-100"} type="button" aria-label="Play Mpulunguse">
                <svg className={"size-5 \x74ranslate-x-px"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </button>
            </div>
            <div className="flex items-start gap-1">
              <div className="min-w-0 flex-1">
                <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/fupq1syanfn-d7754b9b95b6e078">Mpulunguse</a>
                <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/diananalubega">diana nalubega</a>
              </div>
              <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 shrink-0 rounded-full text-muted-foreground -mt-1 -mr-2 size-9"} aria-label="More options for Mpulunguse" type="button" id="radix-_R_19dpbsnl5tbb_" aria-haspopup="menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button></ImportedSongMenu>
            </div>
          </div>
        </li>
        <li className={"w-36 shrink-0 \x73nap-start sm:w-40 lg:w-44 [\x75l.\x67rid_&]:\x77-auto"}>
          <div className="group flex w-full flex-col gap-2">
            <div className="relative">
              <a aria-hidden="true" href="/songs/ynzhcj8htwj-1e92ac3146bf0104" tabIndex={-1}>
                <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/7dbdb8a6ff49dbe4.jpg 256w, /site-assets/e07f8c3b9351b399.jpg 384w, /site-assets/e07f8c3b9351b399.jpg 640w, /site-assets/e07f8c3b9351b399.jpg 750w, /site-assets/e07f8c3b9351b399.jpg 828w, /site-assets/e07f8c3b9351b399.jpg 1080w, /site-assets/e07f8c3b9351b399.jpg 1200w, /site-assets/e07f8c3b9351b399.jpg 1920w, /site-assets/e07f8c3b9351b399.jpg 2048w, /site-assets/e07f8c3b9351b399.jpg 3840w" src="/site-assets/e07f8c3b9351b399.jpg" />
              </a>
              <button className={"absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full \x62g-primary-solid text-white \x73hadow-lg transition \x6dd:\x74ranslate-y-1 md:opacity-0 \x6dd:\x67roup-focus-within:\x74ranslate-y-0 \x6dd:\x67roup-focus-within:\x6fpacity-100 \x6dd:\x67roup-hover:\x74ranslate-y-0 \x6dd:\x67roup-hover:\x6fpacity-100"} type="button" aria-label="Play Very Wello Ft Pr Wilson Bugembe">
                <svg className={"size-5 \x74ranslate-x-px"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </button>
            </div>
            <div className="flex items-start gap-1">
              <div className="min-w-0 flex-1">
                <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ynzhcj8htwj-1e92ac3146bf0104">Very Wello Ft Pr Wilson Bugembe</a>
                <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/damascossesanga">damasco ssesanga</a>
              </div>
              <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 shrink-0 rounded-full text-muted-foreground -mt-1 -mr-2 size-9"} aria-label="More options for Very Wello Ft Pr Wilson Bugembe" type="button" id="radix-_R_19lpbsnl5tbb_" aria-haspopup="menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button></ImportedSongMenu>
            </div>
          </div>
        </li>
        <li className={"w-36 shrink-0 \x73nap-start sm:w-40 lg:w-44 [\x75l.\x67rid_&]:\x77-auto"}>
          <div className="group flex w-full flex-col gap-2">
            <div className="relative">
              <a aria-hidden="true" href="/songs/xxdzmcvlljc-dca44fd627e91086" tabIndex={-1}>
                <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/d0df8438f5bc76fc.jpg 256w, /site-assets/058c0e81379ee0d3.jpg 384w, /site-assets/058c0e81379ee0d3.jpg 640w, /site-assets/058c0e81379ee0d3.jpg 750w, /site-assets/058c0e81379ee0d3.jpg 828w, /site-assets/058c0e81379ee0d3.jpg 1080w, /site-assets/058c0e81379ee0d3.jpg 1200w, /site-assets/058c0e81379ee0d3.jpg 1920w, /site-assets/058c0e81379ee0d3.jpg 2048w, /site-assets/058c0e81379ee0d3.jpg 3840w" src="/site-assets/058c0e81379ee0d3.jpg" />
              </a>
              <button className={"absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full \x62g-primary-solid text-white \x73hadow-lg transition \x6dd:\x74ranslate-y-1 md:opacity-0 \x6dd:\x67roup-focus-within:\x74ranslate-y-0 \x6dd:\x67roup-focus-within:\x6fpacity-100 \x6dd:\x67roup-hover:\x74ranslate-y-0 \x6dd:\x67roup-hover:\x6fpacity-100"} type="button" aria-label="Play Tuvimbe">
                <svg className={"size-5 \x74ranslate-x-px"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </button>
            </div>
            <div className="flex items-start gap-1">
              <div className="min-w-0 flex-1">
                <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/xxdzmcvlljc-dca44fd627e91086">Tuvimbe</a>
                <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kidfox">kid fox</a>
              </div>
              <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 shrink-0 rounded-full text-muted-foreground -mt-1 -mr-2 size-9"} aria-label="More options for Tuvimbe" type="button" id="radix-_R_19tpbsnl5tbb_" aria-haspopup="menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button></ImportedSongMenu>
            </div>
          </div>
        </li>
        <li className={"w-36 shrink-0 \x73nap-start sm:w-40 lg:w-44 [\x75l.\x67rid_&]:\x77-auto"}>
          <div className="group flex w-full flex-col gap-2">
            <div className="relative">
              <a aria-hidden="true" href="/songs/5pj7k9dbtrm-e53628fa793ad26b" tabIndex={-1}>
                <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/13cf08febc587ea0.jpg 256w, /site-assets/ffba3ca232047203.jpg 384w, /site-assets/ffba3ca232047203.jpg 640w, /site-assets/ffba3ca232047203.jpg 750w, /site-assets/ffba3ca232047203.jpg 828w, /site-assets/ffba3ca232047203.jpg 1080w, /site-assets/ffba3ca232047203.jpg 1200w, /site-assets/ffba3ca232047203.jpg 1920w, /site-assets/ffba3ca232047203.jpg 2048w, /site-assets/ffba3ca232047203.jpg 3840w" src="/site-assets/ffba3ca232047203.jpg" />
              </a>
              <button className={"absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full \x62g-primary-solid text-white \x73hadow-lg transition \x6dd:\x74ranslate-y-1 md:opacity-0 \x6dd:\x67roup-focus-within:\x74ranslate-y-0 \x6dd:\x67roup-focus-within:\x6fpacity-100 \x6dd:\x67roup-hover:\x74ranslate-y-0 \x6dd:\x67roup-hover:\x6fpacity-100"} type="button" aria-label="Play Nakupenda">
                <svg className={"size-5 \x74ranslate-x-px"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </button>
            </div>
            <div className="flex items-start gap-1">
              <div className="min-w-0 flex-1">
                <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/5pj7k9dbtrm-e53628fa793ad26b">Nakupenda</a>
                <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/tracymirembe">tracy melon</a>
              </div>
              <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 shrink-0 rounded-full text-muted-foreground -mt-1 -mr-2 size-9"} aria-label="More options for Nakupenda" type="button" id="radix-_R_1a5pbsnl5tbb_" aria-haspopup="menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button></ImportedSongMenu>
            </div>
          </div>
        </li>
        <li className={"w-36 shrink-0 \x73nap-start sm:w-40 lg:w-44 [\x75l.\x67rid_&]:\x77-auto"}>
          <div className="group flex w-full flex-col gap-2">
            <div className="relative">
              <a aria-hidden="true" href="/songs/d2jtrchmv6z-b0ee3a4a73a74319" tabIndex={-1}>
                <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/0687fd5082d77c94.png 256w, /site-assets/28e8b9f232eaaf21.png 384w, /site-assets/28e8b9f232eaaf21.png 640w, /site-assets/28e8b9f232eaaf21.png 750w, /site-assets/28e8b9f232eaaf21.png 828w, /site-assets/28e8b9f232eaaf21.png 1080w, /site-assets/28e8b9f232eaaf21.png 1200w, /site-assets/28e8b9f232eaaf21.png 1920w, /site-assets/28e8b9f232eaaf21.png 2048w, /site-assets/28e8b9f232eaaf21.png 3840w" src="/site-assets/28e8b9f232eaaf21.png" />
              </a>
              <button className={"absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full \x62g-primary-solid text-white \x73hadow-lg transition \x6dd:\x74ranslate-y-1 md:opacity-0 \x6dd:\x67roup-focus-within:\x74ranslate-y-0 \x6dd:\x67roup-focus-within:\x6fpacity-100 \x6dd:\x67roup-hover:\x74ranslate-y-0 \x6dd:\x67roup-hover:\x6fpacity-100"} type="button" aria-label="Play Omukono gwo ft Lydia Jazmine">
                <svg className={"size-5 \x74ranslate-x-px"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </button>
            </div>
            <div className="flex items-start gap-1">
              <div className="min-w-0 flex-1">
                <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/d2jtrchmv6z-b0ee3a4a73a74319">Omukono gwo ft Lydia Jazmine</a>
                <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/magictouch">dj magic touch</a>
              </div>
              <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 shrink-0 rounded-full text-muted-foreground -mt-1 -mr-2 size-9"} aria-label="More options for Omukono gwo ft Lydia Jazmine" type="button" id="radix-_R_1adpbsnl5tbb_" aria-haspopup="menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button></ImportedSongMenu>
            </div>
          </div>
        </li>
        <li className={"w-36 shrink-0 \x73nap-start sm:w-40 lg:w-44 [\x75l.\x67rid_&]:\x77-auto"}>
          <div className="group flex w-full flex-col gap-2">
            <div className="relative">
              <a aria-hidden="true" href="/songs/cb5fbjjx9ak-89c38d5e9878b23e" tabIndex={-1}>
                <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/da71ac3285cda951.jpg 256w, /site-assets/0f28f408142d5d77.jpg 384w, /site-assets/0f28f408142d5d77.jpg 640w, /site-assets/0f28f408142d5d77.jpg 750w, /site-assets/0f28f408142d5d77.jpg 828w, /site-assets/0f28f408142d5d77.jpg 1080w, /site-assets/0f28f408142d5d77.jpg 1200w, /site-assets/0f28f408142d5d77.jpg 1920w, /site-assets/0f28f408142d5d77.jpg 2048w, /site-assets/0f28f408142d5d77.jpg 3840w" src="/site-assets/0f28f408142d5d77.jpg" />
              </a>
              <button className={"absolute right-2 bottom-2 flex size-11 items-center justify-center rounded-full \x62g-primary-solid text-white \x73hadow-lg transition \x6dd:\x74ranslate-y-1 md:opacity-0 \x6dd:\x67roup-focus-within:\x74ranslate-y-0 \x6dd:\x67roup-focus-within:\x6fpacity-100 \x6dd:\x67roup-hover:\x74ranslate-y-0 \x6dd:\x67roup-hover:\x6fpacity-100"} type="button" aria-label="Play See You Tonight ft Cindy">
                <svg className={"size-5 \x74ranslate-x-px"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </button>
            </div>
            <div className="flex items-start gap-1">
              <div className="min-w-0 flex-1">
                <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/cb5fbjjx9ak-89c38d5e9878b23e">See You Tonight ft Cindy</a>
                <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/diagramevolution">omega 256</a>
              </div>
              <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 shrink-0 rounded-full text-muted-foreground -mt-1 -mr-2 size-9"} aria-label="More options for See You Tonight ft Cindy" type="button" id="radix-_R_1alpbsnl5tbb_" aria-haspopup="menu">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </button></ImportedSongMenu>
            </div>
          </div>
        </li>
      </ul>
    </section>
  );
}

function ImportedAsideNewEntries() {
  return (
    <aside className="flex flex-col gap-10">
      <section className="px-2" aria-labelledby="new-entries">
        <h2 className="px-2 pb-2 text-lg font-bold" id="new-entries">New entries</h2>
        <ol className="flex flex-col" aria-label="New entries">
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Mak Tic ft Big Virus">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/0f2dd3282d4110ce.jpg 32w, /site-assets/0f2dd3282d4110ce.jpg 48w, /site-assets/0f2dd3282d4110ce.jpg 64w, /site-assets/0f2dd3282d4110ce.jpg 96w, /site-assets/e0aa26e96505c85b.jpg 128w, /site-assets/e0aa26e96505c85b.jpg 256w, /site-assets/064724a8d76f02b5.jpg 384w, /site-assets/064724a8d76f02b5.jpg 640w, /site-assets/064724a8d76f02b5.jpg 750w, /site-assets/064724a8d76f02b5.jpg 828w, /site-assets/064724a8d76f02b5.jpg 1080w, /site-assets/064724a8d76f02b5.jpg 1200w, /site-assets/064724a8d76f02b5.jpg 1920w, /site-assets/064724a8d76f02b5.jpg 2048w, /site-assets/064724a8d76f02b5.jpg 3840w" src="/site-assets/064724a8d76f02b5.jpg" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/zx2q4sclzvy-d5261acc613625ad">Mak Tic ft Big Virus</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/deeug">mr. dee ug</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:34</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Mak Tic ft Big Virus" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Mak Tic ft Big Virus" type="button" id="radix-_R_octbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play January">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/d4f1224af46ab51e.jpg 32w, /site-assets/d4f1224af46ab51e.jpg 48w, /site-assets/d4f1224af46ab51e.jpg 64w, /site-assets/d4f1224af46ab51e.jpg 96w, /site-assets/915d8e50b5918f5c.jpg 128w, /site-assets/915d8e50b5918f5c.jpg 256w, /site-assets/58347e7b5812d1b2.jpg 384w, /site-assets/58347e7b5812d1b2.jpg 640w, /site-assets/58347e7b5812d1b2.jpg 750w, /site-assets/58347e7b5812d1b2.jpg 828w, /site-assets/58347e7b5812d1b2.jpg 1080w, /site-assets/58347e7b5812d1b2.jpg 1200w, /site-assets/58347e7b5812d1b2.jpg 1920w, /site-assets/58347e7b5812d1b2.jpg 2048w, /site-assets/58347e7b5812d1b2.jpg 3840w" src="/site-assets/58347e7b5812d1b2.jpg" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ovo7haekrfo-edb4dac893c04b05">January</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/leggboii">leggboii</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:56</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like January" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for January" type="button" id="radix-_R_oktbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Nalukwago">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/83f3440e308ab650.jpg 32w, /site-assets/83f3440e308ab650.jpg 48w, /site-assets/83f3440e308ab650.jpg 64w, /site-assets/83f3440e308ab650.jpg 96w, /site-assets/ee34ff888d65a616.jpg 128w, /site-assets/ee34ff888d65a616.jpg 256w, /site-assets/d48973a315785216.jpg 384w, /site-assets/d48973a315785216.jpg 640w, /site-assets/d48973a315785216.jpg 750w, /site-assets/d48973a315785216.jpg 828w, /site-assets/d48973a315785216.jpg 1080w, /site-assets/d48973a315785216.jpg 1200w, /site-assets/d48973a315785216.jpg 1920w, /site-assets/d48973a315785216.jpg 2048w, /site-assets/d48973a315785216.jpg 3840w" src="/site-assets/d48973a315785216.jpg" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/uipnhm2aydi-f067ae069350523e">Nalukwago</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/samasojah">sama sojah</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:28</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Nalukwago" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Nalukwago" type="button" id="radix-_R_ostbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play I Do">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/7ad9918db1374c1e.jpg 32w, /site-assets/7ad9918db1374c1e.jpg 48w, /site-assets/7ad9918db1374c1e.jpg 64w, /site-assets/7ad9918db1374c1e.jpg 96w, /site-assets/20b31d9941cdd0e9.jpg 128w, /site-assets/20b31d9941cdd0e9.jpg 256w, /site-assets/aa14e40a3f80fa2d.jpg 384w, /site-assets/aa14e40a3f80fa2d.jpg 640w, /site-assets/aa14e40a3f80fa2d.jpg 750w, /site-assets/aa14e40a3f80fa2d.jpg 828w, /site-assets/aa14e40a3f80fa2d.jpg 1080w, /site-assets/aa14e40a3f80fa2d.jpg 1200w, /site-assets/aa14e40a3f80fa2d.jpg 1920w, /site-assets/aa14e40a3f80fa2d.jpg 2048w, /site-assets/aa14e40a3f80fa2d.jpg 3840w" src="/site-assets/aa14e40a3f80fa2d.jpg" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/oaz4kqwhf61-f56edb4259aba1bc">I Do</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/josechameleone">jose chameleone</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:34</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like I Do" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for I Do" type="button" id="radix-_R_p4tbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Akagambo Kulikayo">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/2aa475a4f7f2f8de.jpg 32w, /site-assets/2aa475a4f7f2f8de.jpg 48w, /site-assets/2aa475a4f7f2f8de.jpg 64w, /site-assets/2aa475a4f7f2f8de.jpg 96w, /site-assets/4bc61edbf3adf59d.jpg 128w, /site-assets/4bc61edbf3adf59d.jpg 256w, /site-assets/b9210b90016d2167.jpg 384w, /site-assets/b9210b90016d2167.jpg 640w, /site-assets/b9210b90016d2167.jpg 750w, /site-assets/b9210b90016d2167.jpg 828w, /site-assets/b9210b90016d2167.jpg 1080w, /site-assets/b9210b90016d2167.jpg 1200w, /site-assets/b9210b90016d2167.jpg 1920w, /site-assets/b9210b90016d2167.jpg 2048w, /site-assets/b9210b90016d2167.jpg 3840w" src="/site-assets/b9210b90016d2167.jpg" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/kakj8jjqeaz-720ae8f81af656e3">Akagambo Kulikayo</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/mesachsemakula">mesach semakula</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>5:04</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Akagambo Kulikayo" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Akagambo Kulikayo" type="button" id="radix-_R_pctbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Aitel Iwos ft D Lebo">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/b4aaa68ec471b501.png 32w, /site-assets/b4aaa68ec471b501.png 48w, /site-assets/b4aaa68ec471b501.png 64w, /site-assets/b4aaa68ec471b501.png 96w, /site-assets/fc911084760b6ef2.png 128w, /site-assets/fc911084760b6ef2.png 256w, /site-assets/441bbef454130de3.png 384w, /site-assets/441bbef454130de3.png 640w, /site-assets/441bbef454130de3.png 750w, /site-assets/441bbef454130de3.png 828w, /site-assets/441bbef454130de3.png 1080w, /site-assets/441bbef454130de3.png 1200w, /site-assets/441bbef454130de3.png 1920w, /site-assets/441bbef454130de3.png 2048w, /site-assets/441bbef454130de3.png 3840w" src="/site-assets/441bbef454130de3.png" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/pakd8rb10fx-b8ccf15732a61a64">Aitel Iwos ft D Lebo</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/markdaurban">mark da urban</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:49</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Aitel Iwos ft D Lebo" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Aitel Iwos ft D Lebo" type="button" id="radix-_R_pktbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Obasinga">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a4192135b4c4afb1.jpg 32w, /site-assets/a4192135b4c4afb1.jpg 48w, /site-assets/a4192135b4c4afb1.jpg 64w, /site-assets/a4192135b4c4afb1.jpg 96w, /site-assets/a43ffa7dcfd608a8.jpg 128w, /site-assets/a43ffa7dcfd608a8.jpg 256w, /site-assets/7baf0f3f30f35bd2.jpg 384w, /site-assets/7baf0f3f30f35bd2.jpg 640w, /site-assets/7baf0f3f30f35bd2.jpg 750w, /site-assets/7baf0f3f30f35bd2.jpg 828w, /site-assets/7baf0f3f30f35bd2.jpg 1080w, /site-assets/7baf0f3f30f35bd2.jpg 1200w, /site-assets/7baf0f3f30f35bd2.jpg 1920w, /site-assets/7baf0f3f30f35bd2.jpg 2048w, /site-assets/7baf0f3f30f35bd2.jpg 3840w" src="/site-assets/7baf0f3f30f35bd2.jpg" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/xwpcwy6ivwd-f05282113eb6070b">Obasinga</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/fillemutoni">fille music</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:08</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Obasinga" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Obasinga" type="button" id="radix-_R_pstbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Omwana Ono">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/3a1730d43805d079.jpg 32w, /site-assets/3a1730d43805d079.jpg 48w, /site-assets/3a1730d43805d079.jpg 64w, /site-assets/3a1730d43805d079.jpg 96w, /site-assets/225aac30b100670d.jpg 128w, /site-assets/225aac30b100670d.jpg 256w, /site-assets/53c84b719e74e52c.jpg 384w, /site-assets/53c84b719e74e52c.jpg 640w, /site-assets/53c84b719e74e52c.jpg 750w, /site-assets/53c84b719e74e52c.jpg 828w, /site-assets/53c84b719e74e52c.jpg 1080w, /site-assets/53c84b719e74e52c.jpg 1200w, /site-assets/53c84b719e74e52c.jpg 1920w, /site-assets/53c84b719e74e52c.jpg 2048w, /site-assets/53c84b719e74e52c.jpg 3840w" src="/site-assets/53c84b719e74e52c.jpg" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/nne5uad0xel-4b8b97707c5d23b3">Omwana Ono</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/samasojah">sama sojah</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:53</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Omwana Ono" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Omwana Ono" type="button" id="radix-_R_q4tbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
        </ol>
      </section>
      <section className="flex flex-col gap-3 px-4" aria-labelledby="industry-news">
        <div className="flex items-end justify-between">
          <h2 className="text-lg font-bold" id="industry-news">News around the industry</h2>
          <a className="text-sm text-muted-foreground hover:text-foreground" href="/buzz">More</a>
        </div>
        <ul className="flex flex-col gap-4">
          <li>
            <a className="group flex gap-3 items-center" href="/buzz/1796290922-jose-chameleones-final-journey-uganda-to-give-music-icon-a-five-day-farewell">
              <div className={"relative shrink-0 overflow-hidden rounded-xl \x62g-muted aspect-square w-20"}>
                <img className={"object-cover transition-transform \x67roup-hover:\x73cale-105"} style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="" loading="lazy" decoding="async" sizes="80px" srcSet="/site-assets/f12c1f4e11fbf725.jpg 32w, /site-assets/f12c1f4e11fbf725.jpg 48w, /site-assets/f12c1f4e11fbf725.jpg 64w, /site-assets/f12c1f4e11fbf725.jpg 96w, /site-assets/1b587db9b2b74b03.jpg 128w, /site-assets/1b587db9b2b74b03.jpg 256w, /site-assets/cdd428299ff04b2f.jpg 384w, /site-assets/cdd428299ff04b2f.jpg 640w, /site-assets/cdd428299ff04b2f.jpg 750w, /site-assets/cdd428299ff04b2f.jpg 828w, /site-assets/cdd428299ff04b2f.jpg 1080w, /site-assets/cdd428299ff04b2f.jpg 1200w, /site-assets/cdd428299ff04b2f.jpg 1920w, /site-assets/cdd428299ff04b2f.jpg 2048w, /site-assets/cdd428299ff04b2f.jpg 3840w" src="/site-assets/cdd428299ff04b2f.jpg" />
              </div>
              <div className="min-w-0">
                <h3 className={"font-semibold \x67roup-hover:\x75nderline \x6cine-clamp-2 text-sm"}>Jose Chameleone's Final Journey: Uganda to Give Music Icon a Five-Day Farewell</h3>
                <time className="mt-1 block text-xs text-muted-foreground" dateTime="2026-12-03T09:42:02.386076Z">3 Dec 2026</time>
              </div>
            </a>
          </li>
          <li>
            <a className="group flex gap-3 items-center" href="/buzz/1796283845-museveni-approves-national-requiem-mass-for-jose-chameleone-at-kololo">
              <div className={"relative shrink-0 overflow-hidden rounded-xl \x62g-muted aspect-square w-20"}>
                <img className={"object-cover transition-transform \x67roup-hover:\x73cale-105"} style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="" loading="lazy" decoding="async" sizes="80px" srcSet="/site-assets/dace9cb6e5da6e1e.jpg 32w, /site-assets/dace9cb6e5da6e1e.jpg 48w, /site-assets/dace9cb6e5da6e1e.jpg 64w, /site-assets/dace9cb6e5da6e1e.jpg 96w, /site-assets/3ea338a80fc7cf87.jpg 128w, /site-assets/3ea338a80fc7cf87.jpg 256w, /site-assets/154ddf8132ae1816.jpg 384w, /site-assets/154ddf8132ae1816.jpg 640w, /site-assets/154ddf8132ae1816.jpg 750w, /site-assets/154ddf8132ae1816.jpg 828w, /site-assets/154ddf8132ae1816.jpg 1080w, /site-assets/154ddf8132ae1816.jpg 1200w, /site-assets/154ddf8132ae1816.jpg 1920w, /site-assets/154ddf8132ae1816.jpg 2048w, /site-assets/154ddf8132ae1816.jpg 3840w" src="/site-assets/154ddf8132ae1816.jpg" />
              </div>
              <div className="min-w-0">
                <h3 className={"font-semibold \x67roup-hover:\x75nderline \x6cine-clamp-2 text-sm"}>Museveni Approves National Requiem Mass for Jose Chameleone at Kololo</h3>
                <time className="mt-1 block text-xs text-muted-foreground" dateTime="2026-12-03T07:44:05.628095Z">3 Dec 2026</time>
              </div>
            </a>
          </li>
          <li>
            <a className="group flex gap-3 items-center" href="/buzz/1796282145-nairobi-comes-to-a-standstill-as-kenyans-pay-emotional-street-tribute-to-jose-chameleone">
              <div className={"relative shrink-0 overflow-hidden rounded-xl \x62g-muted aspect-square w-20"}>
                <img className={"object-cover transition-transform \x67roup-hover:\x73cale-105"} style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="" loading="lazy" decoding="async" sizes="80px" srcSet="/site-assets/d03ce96ffa83280c.jpg 32w, /site-assets/d03ce96ffa83280c.jpg 48w, /site-assets/d03ce96ffa83280c.jpg 64w, /site-assets/d03ce96ffa83280c.jpg 96w, /site-assets/4d6e2a7c5722bd8b.jpg 128w, /site-assets/4d6e2a7c5722bd8b.jpg 256w, /site-assets/337a7f9cce3b7e91.jpg 384w, /site-assets/337a7f9cce3b7e91.jpg 640w, /site-assets/337a7f9cce3b7e91.jpg 750w, /site-assets/337a7f9cce3b7e91.jpg 828w, /site-assets/337a7f9cce3b7e91.jpg 1080w, /site-assets/337a7f9cce3b7e91.jpg 1200w, /site-assets/337a7f9cce3b7e91.jpg 1920w, /site-assets/337a7f9cce3b7e91.jpg 2048w, /site-assets/337a7f9cce3b7e91.jpg 3840w" src="/site-assets/337a7f9cce3b7e91.jpg" />
              </div>
              <div className="min-w-0">
                <h3 className={"font-semibold \x67roup-hover:\x75nderline \x6cine-clamp-2 text-sm"}>Nairobi Comes to a Standstill as Kenyans Pay Emotional Street Tribute to Jose Chameleone</h3>
                <time className="mt-1 block text-xs text-muted-foreground" dateTime="2026-12-03T07:15:45.252884Z">3 Dec 2026</time>
              </div>
            </a>
          </li>
        </ul>
      </section>
    </aside>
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
