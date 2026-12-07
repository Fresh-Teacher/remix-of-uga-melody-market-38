import logoAsset from "@/assets/binyanyanyanya-logo.png.asset.json";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import type { ReactNode, CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/discover.css?raw";

export const Route = createFileRoute("/discover")({
  beforeLoad: () => { throw redirect({ to: '/', statusCode: 301 }); },
  head: () => ({ meta: [{"title": "Discover Music — Binyanyanyanya"}, {"name": "description", "content": "Discover trending songs, recently added music, featured tracks and albums on Binyanyanyanya."}, {"property": "og:title", "content": "Discover Music — Binyanyanyanya"}, {"property": "og:description", "content": "Discover trending songs, recently added music, featured tracks and albums on Binyanyanyanya."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "className": "i5sUPG_variable", "lang": "en" }, body: { "className": "\x6din-h-dvh", "data-site-import-popup-incomplete": "limit" } } },
  component: Index,
});

function Index() {
  const [activeTab, setActiveTab] = useState("popular");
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
    <style>{"@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"0\"]{transform:none!important;}}}\n@layer imported-inline{@media(max-width:767px){[data-import-mobile-style=\"1\"]{transform:none!important;}}}"}</style>
      <div hidden />
      <div className={"flex min-h-dvh flex-col pb-[calc(var(--tabbar-height)+var(--player-height)+var(--safe-bottom))] \x6dd:\x70b-(\x2d-player-height)"}>
        <ImportedHeader />
        <main className="flex-1" id="content">
          <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-10 py-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="flex min-w-0 flex-col gap-4">
              <h1 className="px-4 text-3xl font-bold">Discover</h1>
              <div className={"group/tabs flex \x64ata-horizontal:\x66lex-col gap-4"} dir="ltr" data-orientation="horizontal">
                <div className={"group/tabs-list inline-flex items-center justify-center rounded-lg p-[3px] text-muted-foreground \x67roup-data-horizontal/\x74abs:\x68-8 \x67roup-data-vertical/\x74abs:\x68-fit \x67roup-data-vertical/\x74abs:\x66lex-col \x64ata-[\x76ariant=\x6cine]:\x72ounded-none \x62g-muted mx-4 w-fit max-w-[calc(100%-2rem)] overflow-x-auto"} style={{ outline: "none" }} role="tablist" aria-orientation="horizontal" data-variant="default" tabIndex={0} data-orientation="horizontal">
                  <button className={"relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md \x62order \x62order-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap \x74ext-foreground/\x360 transition-all \x67roup-data-vertical/\x74abs:\x77-full \x67roup-data-vertical/\x74abs:\x6austify-start hover:text-foreground \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-[\x33px] \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x6futline-1 \x66ocus-visible:\x6futline-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x68as-data-[\x69con=\x69nline-end]:\x70r-1 \x68as-data-[\x69con=\x69nline-start]:\x70l-1 \x64ark:\x74ext-muted-foreground \x64ark:\x68over:\x74ext-foreground \x67roup-data-[\x76ariant=\x64efault]/\x74abs-list:\x64ata-active:\x73hadow-sm \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x73hadow-none [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x62g-transparent \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62g-transparent \x64ark:\x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62order-transparent \x64ark:\x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62g-transparent \x64ata-active:\x62g-background \x64ata-active:\x74ext-foreground \x64ark:\x64ata-active:\x62order-input \x64ark:\x64ata-active:\x62g-input/\x330 \x64ark:\x64ata-active:\x74ext-foreground \x61fter:\x61bsolute \x61fter:\x62g-foreground \x61fter:\x6fpacity-0 \x61fter:\x74ransition-opacity \x67roup-data-horizontal/\x74abs:\x61fter:\x69nset-x-0 \x67roup-data-horizontal/\x74abs:\x61fter:\x62ottom-[\x2d5px] \x67roup-data-horizontal/\x74abs:\x61fter:\x68-0.\x35 \x67roup-data-vertical/\x74abs:\x61fter:\x69nset-y-0 \x67roup-data-vertical/\x74abs:\x61fter:\x2dright-1 \x67roup-data-vertical/\x74abs:\x61fter:\x77-0.\x35 \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x61fter:\x6fpacity-100"} onClick={() => setActiveTab("popular")} type="button" role="tab" aria-selected={activeTab === "popular"} aria-controls="radix-_R_15bsnl5tbb_-content-popular" data-state={activeTab === "popular" ? "active" : "inactive"} id="radix-_R_15bsnl5tbb_-trigger-popular" tabIndex={activeTab === "popular" ? 0 : -1} data-orientation="horizontal">Trending</button>
                  <button className={"relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md \x62order \x62order-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap \x74ext-foreground/\x360 transition-all \x67roup-data-vertical/\x74abs:\x77-full \x67roup-data-vertical/\x74abs:\x6austify-start hover:text-foreground \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-[\x33px] \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x6futline-1 \x66ocus-visible:\x6futline-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x68as-data-[\x69con=\x69nline-end]:\x70r-1 \x68as-data-[\x69con=\x69nline-start]:\x70l-1 \x64ark:\x74ext-muted-foreground \x64ark:\x68over:\x74ext-foreground \x67roup-data-[\x76ariant=\x64efault]/\x74abs-list:\x64ata-active:\x73hadow-sm \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x73hadow-none [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x62g-transparent \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62g-transparent \x64ark:\x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62order-transparent \x64ark:\x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62g-transparent \x64ata-active:\x62g-background \x64ata-active:\x74ext-foreground \x64ark:\x64ata-active:\x62order-input \x64ark:\x64ata-active:\x62g-input/\x330 \x64ark:\x64ata-active:\x74ext-foreground \x61fter:\x61bsolute \x61fter:\x62g-foreground \x61fter:\x6fpacity-0 \x61fter:\x74ransition-opacity \x67roup-data-horizontal/\x74abs:\x61fter:\x69nset-x-0 \x67roup-data-horizontal/\x74abs:\x61fter:\x62ottom-[\x2d5px] \x67roup-data-horizontal/\x74abs:\x61fter:\x68-0.\x35 \x67roup-data-vertical/\x74abs:\x61fter:\x69nset-y-0 \x67roup-data-vertical/\x74abs:\x61fter:\x2dright-1 \x67roup-data-vertical/\x74abs:\x61fter:\x77-0.\x35 \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x61fter:\x6fpacity-100"} onClick={() => setActiveTab("recent")} type="button" role="tab" aria-selected={activeTab === "recent"} aria-controls="radix-_R_15bsnl5tbb_-content-recent" data-state={activeTab === "recent" ? "active" : "inactive"} id="radix-_R_15bsnl5tbb_-trigger-recent" tabIndex={activeTab === "recent" ? 0 : -1} data-orientation="horizontal">Recently added</button>
                  <button className={"relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md \x62order \x62order-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap \x74ext-foreground/\x360 transition-all \x67roup-data-vertical/\x74abs:\x77-full \x67roup-data-vertical/\x74abs:\x6austify-start hover:text-foreground \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-[\x33px] \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x6futline-1 \x66ocus-visible:\x6futline-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x68as-data-[\x69con=\x69nline-end]:\x70r-1 \x68as-data-[\x69con=\x69nline-start]:\x70l-1 \x64ark:\x74ext-muted-foreground \x64ark:\x68over:\x74ext-foreground \x67roup-data-[\x76ariant=\x64efault]/\x74abs-list:\x64ata-active:\x73hadow-sm \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x73hadow-none [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x62g-transparent \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62g-transparent \x64ark:\x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62order-transparent \x64ark:\x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62g-transparent \x64ata-active:\x62g-background \x64ata-active:\x74ext-foreground \x64ark:\x64ata-active:\x62order-input \x64ark:\x64ata-active:\x62g-input/\x330 \x64ark:\x64ata-active:\x74ext-foreground \x61fter:\x61bsolute \x61fter:\x62g-foreground \x61fter:\x6fpacity-0 \x61fter:\x74ransition-opacity \x67roup-data-horizontal/\x74abs:\x61fter:\x69nset-x-0 \x67roup-data-horizontal/\x74abs:\x61fter:\x62ottom-[\x2d5px] \x67roup-data-horizontal/\x74abs:\x61fter:\x68-0.\x35 \x67roup-data-vertical/\x74abs:\x61fter:\x69nset-y-0 \x67roup-data-vertical/\x74abs:\x61fter:\x2dright-1 \x67roup-data-vertical/\x74abs:\x61fter:\x77-0.\x35 \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x61fter:\x6fpacity-100"} onClick={() => setActiveTab("featured")} type="button" role="tab" aria-selected={activeTab === "featured"} aria-controls="radix-_R_15bsnl5tbb_-content-featured" data-state={activeTab === "featured" ? "active" : "inactive"} id="radix-_R_15bsnl5tbb_-trigger-featured" tabIndex={activeTab === "featured" ? 0 : -1} data-orientation="horizontal">Featured</button>
                  <button className={"relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md \x62order \x62order-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap \x74ext-foreground/\x360 transition-all \x67roup-data-vertical/\x74abs:\x77-full \x67roup-data-vertical/\x74abs:\x6austify-start hover:text-foreground \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-[\x33px] \x66ocus-visible:\x72ing-ring/\x350 \x66ocus-visible:\x6futline-1 \x66ocus-visible:\x6futline-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x68as-data-[\x69con=\x69nline-end]:\x70r-1 \x68as-data-[\x69con=\x69nline-start]:\x70l-1 \x64ark:\x74ext-muted-foreground \x64ark:\x68over:\x74ext-foreground \x67roup-data-[\x76ariant=\x64efault]/\x74abs-list:\x64ata-active:\x73hadow-sm \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x73hadow-none [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x62g-transparent \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62g-transparent \x64ark:\x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62order-transparent \x64ark:\x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x62g-transparent \x64ata-active:\x62g-background \x64ata-active:\x74ext-foreground \x64ark:\x64ata-active:\x62order-input \x64ark:\x64ata-active:\x62g-input/\x330 \x64ark:\x64ata-active:\x74ext-foreground \x61fter:\x61bsolute \x61fter:\x62g-foreground \x61fter:\x6fpacity-0 \x61fter:\x74ransition-opacity \x67roup-data-horizontal/\x74abs:\x61fter:\x69nset-x-0 \x67roup-data-horizontal/\x74abs:\x61fter:\x62ottom-[\x2d5px] \x67roup-data-horizontal/\x74abs:\x61fter:\x68-0.\x35 \x67roup-data-vertical/\x74abs:\x61fter:\x69nset-y-0 \x67roup-data-vertical/\x74abs:\x61fter:\x2dright-1 \x67roup-data-vertical/\x74abs:\x61fter:\x77-0.\x35 \x67roup-data-[\x76ariant=\x6cine]/\x74abs-list:\x64ata-active:\x61fter:\x6fpacity-100"} onClick={() => setActiveTab("albums")} type="button" role="tab" aria-selected={activeTab === "albums"} aria-controls="radix-_R_15bsnl5tbb_-content-albums" data-state={activeTab === "albums" ? "active" : "inactive"} id="radix-_R_15bsnl5tbb_-trigger-albums" tabIndex={activeTab === "albums" ? 0 : -1} data-orientation="horizontal">Albums</button>
                </div>
                <div className={"flex-1 text-sm \x6futline-none px-2 \x64ata-[\x73tate=\x69nactive]:\x68idden"} data-state={activeTab === "popular" ? "active" : "inactive"} hidden={activeTab !== "popular"} data-orientation="horizontal" style={{ display: activeTab === "popular" ? "block" : "none" }} role="tabpanel" aria-labelledby="radix-_R_15bsnl5tbb_-trigger-popular" id="radix-_R_15bsnl5tbb_-content-popular" tabIndex={0}>
                  <div className="flex flex-col gap-4">
                    <ol className="flex flex-col" aria-label="Trending songs">
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Am Okay ft Black Shuga">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/580da02329244169.jpg 32w, /site-assets/580da02329244169.jpg 48w, /site-assets/580da02329244169.jpg 64w, /site-assets/580da02329244169.jpg 96w, /site-assets/aa24cc308ebc2b05.jpg 384w, /site-assets/aa24cc308ebc2b05.jpg 640w, /site-assets/aa24cc308ebc2b05.jpg 750w, /site-assets/aa24cc308ebc2b05.jpg 828w, /site-assets/aa24cc308ebc2b05.jpg 1080w, /site-assets/aa24cc308ebc2b05.jpg 1200w, /site-assets/aa24cc308ebc2b05.jpg 1920w, /site-assets/aa24cc308ebc2b05.jpg 2048w, /site-assets/aa24cc308ebc2b05.jpg 3840w" src="/site-assets/aa24cc308ebc2b05.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/hyer7ckzsks-e150bb35adb09ec0">Am Okay ft Black Shuga</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/latywizy">laty wizy</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:12</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-label="Like Am Okay ft Black Shuga" aria-haspopup="dialog" aria-controls="radix-_r_d4_">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Am Okay ft Black Shuga" type="button" id="radix-_R_1gar5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Akello ft Siima">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/7579913adca2d6ac.jpg 32w, /site-assets/7579913adca2d6ac.jpg 48w, /site-assets/7579913adca2d6ac.jpg 64w, /site-assets/7579913adca2d6ac.jpg 96w, /site-assets/bd6a9ab23a50ba1a.jpg 384w, /site-assets/bd6a9ab23a50ba1a.jpg 640w, /site-assets/bd6a9ab23a50ba1a.jpg 750w, /site-assets/bd6a9ab23a50ba1a.jpg 828w, /site-assets/bd6a9ab23a50ba1a.jpg 1080w, /site-assets/bd6a9ab23a50ba1a.jpg 1200w, /site-assets/bd6a9ab23a50ba1a.jpg 1920w, /site-assets/bd6a9ab23a50ba1a.jpg 2048w, /site-assets/bd6a9ab23a50ba1a.jpg 3840w" src="/site-assets/bd6a9ab23a50ba1a.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/3oynsdtagae-4009b2999bfb4786">Akello ft Siima</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/akisafortunate">akisa</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:20</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-expanded={openMenu0 === "observed-2"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-2" ? null : "observed-2"); }} type="button" aria-label="Like Akello ft Siima" aria-haspopup="dialog" aria-controls="radix-_r_d7_">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Akello ft Siima" type="button" id="radix-_R_1gir5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ebyadala">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/9dbe5379f9a6918b.jpg 32w, /site-assets/9dbe5379f9a6918b.jpg 48w, /site-assets/9dbe5379f9a6918b.jpg 64w, /site-assets/9dbe5379f9a6918b.jpg 96w, /site-assets/118a43d266722ed3.jpg 384w, /site-assets/118a43d266722ed3.jpg 640w, /site-assets/118a43d266722ed3.jpg 750w, /site-assets/118a43d266722ed3.jpg 828w, /site-assets/118a43d266722ed3.jpg 1080w, /site-assets/118a43d266722ed3.jpg 1200w, /site-assets/118a43d266722ed3.jpg 1920w, /site-assets/118a43d266722ed3.jpg 2048w, /site-assets/118a43d266722ed3.jpg 3840w" src="/site-assets/118a43d266722ed3.jpg" />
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
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ebyadala" type="button" id="radix-_R_1gqr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Mpulunguse">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/5ce20810461afd95.jpg 32w, /site-assets/5ce20810461afd95.jpg 48w, /site-assets/5ce20810461afd95.jpg 64w, /site-assets/5ce20810461afd95.jpg 96w, /site-assets/1d923916cca0896f.jpg 384w, /site-assets/1d923916cca0896f.jpg 640w, /site-assets/1d923916cca0896f.jpg 750w, /site-assets/1d923916cca0896f.jpg 828w, /site-assets/1d923916cca0896f.jpg 1080w, /site-assets/1d923916cca0896f.jpg 1200w, /site-assets/1d923916cca0896f.jpg 1920w, /site-assets/1d923916cca0896f.jpg 2048w, /site-assets/1d923916cca0896f.jpg 3840w" src="/site-assets/1d923916cca0896f.jpg" />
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
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Mpulunguse" type="button" id="radix-_R_1h2r5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Tuvimbe">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/1a6f8738ffb1560d.jpg 32w, /site-assets/1a6f8738ffb1560d.jpg 48w, /site-assets/1a6f8738ffb1560d.jpg 64w, /site-assets/1a6f8738ffb1560d.jpg 96w, /site-assets/058c0e81379ee0d3.jpg 384w, /site-assets/058c0e81379ee0d3.jpg 640w, /site-assets/058c0e81379ee0d3.jpg 750w, /site-assets/058c0e81379ee0d3.jpg 828w, /site-assets/058c0e81379ee0d3.jpg 1080w, /site-assets/058c0e81379ee0d3.jpg 1200w, /site-assets/058c0e81379ee0d3.jpg 1920w, /site-assets/058c0e81379ee0d3.jpg 2048w, /site-assets/058c0e81379ee0d3.jpg 3840w" src="/site-assets/058c0e81379ee0d3.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/xxdzmcvlljc-dca44fd627e91086">Tuvimbe</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kidfox">kid fox</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:17</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Tuvimbe" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Tuvimbe" type="button" id="radix-_R_1har5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Runway">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/43cd64da83a1d469.jpg 32w, /site-assets/43cd64da83a1d469.jpg 48w, /site-assets/43cd64da83a1d469.jpg 64w, /site-assets/43cd64da83a1d469.jpg 96w, /site-assets/77a489284cbc1b03.jpg 384w, /site-assets/77a489284cbc1b03.jpg 640w, /site-assets/77a489284cbc1b03.jpg 750w, /site-assets/77a489284cbc1b03.jpg 828w, /site-assets/77a489284cbc1b03.jpg 1080w, /site-assets/77a489284cbc1b03.jpg 1200w, /site-assets/77a489284cbc1b03.jpg 1920w, /site-assets/77a489284cbc1b03.jpg 2048w, /site-assets/77a489284cbc1b03.jpg 3840w" src="/site-assets/77a489284cbc1b03.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/y01jioaline-6a20dfd14ddaffe0">Runway</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/realhomiequan">real homie quan</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:34</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Runway" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Runway" type="button" id="radix-_R_1hir5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Sija Lala">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/f14aa802d742e8e4.jpg 32w, /site-assets/f14aa802d742e8e4.jpg 48w, /site-assets/f14aa802d742e8e4.jpg 64w, /site-assets/f14aa802d742e8e4.jpg 96w, /site-assets/a27057f423bb8880.jpg 384w, /site-assets/a27057f423bb8880.jpg 640w, /site-assets/a27057f423bb8880.jpg 750w, /site-assets/a27057f423bb8880.jpg 828w, /site-assets/a27057f423bb8880.jpg 1080w, /site-assets/a27057f423bb8880.jpg 1200w, /site-assets/a27057f423bb8880.jpg 1920w, /site-assets/a27057f423bb8880.jpg 2048w, /site-assets/a27057f423bb8880.jpg 3840w" src="/site-assets/a27057f423bb8880.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ulzhootm1tr-33ebbdd3e1351d42">Sija Lala</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/davidlutalo">david lutalo</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:24</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Sija Lala" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Sija Lala" type="button" id="radix-_R_1hqr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label={"Play Nassanga remix ft Eddy Kenzo, Winnie Nwagi, Lil Pazo & Weasel"}>
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/609ceb240dd22009.jpg 32w, /site-assets/609ceb240dd22009.jpg 48w, /site-assets/609ceb240dd22009.jpg 64w, /site-assets/609ceb240dd22009.jpg 96w, /site-assets/f5ef842e1754b32a.jpg 384w, /site-assets/f5ef842e1754b32a.jpg 640w, /site-assets/f5ef842e1754b32a.jpg 750w, /site-assets/f5ef842e1754b32a.jpg 828w, /site-assets/f5ef842e1754b32a.jpg 1080w, /site-assets/f5ef842e1754b32a.jpg 1200w, /site-assets/f5ef842e1754b32a.jpg 1920w, /site-assets/f5ef842e1754b32a.jpg 2048w, /site-assets/f5ef842e1754b32a.jpg 3840w" src="/site-assets/f5ef842e1754b32a.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/9mj3pocn7sr-4c30ccefdab75dac">Nassanga remix ft Eddy Kenzo, Winnie Nwagi, Lil Pazo &amp; Weasel</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/khalifahaganaga">khalifah aganaga</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:44</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label={"Like Nassanga remix ft Eddy Kenzo, Winnie Nwagi, Lil Pazo & Weasel"} aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label={"More options for Nassanga remix ft Eddy Kenzo, Winnie Nwagi, Lil Pazo & Weasel"} type="button" id="radix-_R_1i2r5bsnl5tbb_" aria-haspopup="menu" aria-expanded="false" data-state="closed">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Kabadazo">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/6463824d151f1795.jpg 32w, /site-assets/6463824d151f1795.jpg 48w, /site-assets/6463824d151f1795.jpg 64w, /site-assets/6463824d151f1795.jpg 96w, /site-assets/62640d46d7b76e3a.jpg 384w, /site-assets/62640d46d7b76e3a.jpg 640w, /site-assets/62640d46d7b76e3a.jpg 750w, /site-assets/62640d46d7b76e3a.jpg 828w, /site-assets/62640d46d7b76e3a.jpg 1080w, /site-assets/62640d46d7b76e3a.jpg 1200w, /site-assets/62640d46d7b76e3a.jpg 1920w, /site-assets/62640d46d7b76e3a.jpg 2048w, /site-assets/62640d46d7b76e3a.jpg 3840w" src="/site-assets/62640d46d7b76e3a.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/y1qpbwdilta-77d03498cfb07a83">Kabadazo</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/biswankaug">biswanka</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:41</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Kabadazo" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Kabadazo" type="button" id="radix-_R_1iar5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Tusingwiire">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/fe37a33435dcd84f.jpg 32w, /site-assets/fe37a33435dcd84f.jpg 48w, /site-assets/fe37a33435dcd84f.jpg 64w, /site-assets/fe37a33435dcd84f.jpg 96w, /site-assets/8d0f80aa1cea827e.jpg 384w, /site-assets/8d0f80aa1cea827e.jpg 640w, /site-assets/8d0f80aa1cea827e.jpg 750w, /site-assets/8d0f80aa1cea827e.jpg 828w, /site-assets/8d0f80aa1cea827e.jpg 1080w, /site-assets/8d0f80aa1cea827e.jpg 1200w, /site-assets/8d0f80aa1cea827e.jpg 1920w, /site-assets/8d0f80aa1cea827e.jpg 2048w, /site-assets/8d0f80aa1cea827e.jpg 3840w" src="/site-assets/8d0f80aa1cea827e.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/gcpjip2vxsi-272db9c2c5ab9e6f">Tusingwiire</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/tpaul">t paul</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:40</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Tusingwiire" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Tusingwiire" type="button" id="radix-_R_1iir5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Onyamba Nga Mukama">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/5a747cafdb8d4fdd.jpg 32w, /site-assets/5a747cafdb8d4fdd.jpg 48w, /site-assets/5a747cafdb8d4fdd.jpg 64w, /site-assets/5a747cafdb8d4fdd.jpg 96w, /site-assets/f41c5f37947961bb.jpg 384w, /site-assets/f41c5f37947961bb.jpg 640w, /site-assets/f41c5f37947961bb.jpg 750w, /site-assets/f41c5f37947961bb.jpg 828w, /site-assets/f41c5f37947961bb.jpg 1080w, /site-assets/f41c5f37947961bb.jpg 1200w, /site-assets/f41c5f37947961bb.jpg 1920w, /site-assets/f41c5f37947961bb.jpg 2048w, /site-assets/f41c5f37947961bb.jpg 3840w" src="/site-assets/f41c5f37947961bb.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ngkgroar5xx-96941afe0ead451c">Onyamba Nga Mukama</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/gracenakimera">grace nakimera</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>4:21</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Onyamba Nga Mukama" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Onyamba Nga Mukama" type="button" id="radix-_R_1iqr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Freezing ft An-known Prosper">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/852c49d367291556.jpg 32w, /site-assets/852c49d367291556.jpg 48w, /site-assets/852c49d367291556.jpg 64w, /site-assets/852c49d367291556.jpg 96w, /site-assets/b4d4c0fadac7406f.jpg 384w, /site-assets/b4d4c0fadac7406f.jpg 640w, /site-assets/b4d4c0fadac7406f.jpg 750w, /site-assets/b4d4c0fadac7406f.jpg 828w, /site-assets/b4d4c0fadac7406f.jpg 1080w, /site-assets/b4d4c0fadac7406f.jpg 1200w, /site-assets/b4d4c0fadac7406f.jpg 1920w, /site-assets/b4d4c0fadac7406f.jpg 2048w, /site-assets/b4d4c0fadac7406f.jpg 3840w" src="/site-assets/b4d4c0fadac7406f.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/2sth509nng8-2a6be277424eb31f">Freezing ft An-known Prosper</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/lydiajazmine">lydia jazmine</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:53</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Freezing ft An-known Prosper" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Freezing ft An-known Prosper" type="button" id="radix-_R_1j2r5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Anaconda Ft Bravion Mc">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a64f940ac7264ce1.jpg 32w, /site-assets/a64f940ac7264ce1.jpg 48w, /site-assets/a64f940ac7264ce1.jpg 64w, /site-assets/a64f940ac7264ce1.jpg 96w, /site-assets/e0628d3071b95890.jpg 384w, /site-assets/e0628d3071b95890.jpg 640w, /site-assets/e0628d3071b95890.jpg 750w, /site-assets/e0628d3071b95890.jpg 828w, /site-assets/e0628d3071b95890.jpg 1080w, /site-assets/e0628d3071b95890.jpg 1200w, /site-assets/e0628d3071b95890.jpg 1920w, /site-assets/e0628d3071b95890.jpg 2048w, /site-assets/e0628d3071b95890.jpg 3840w" src="/site-assets/e0628d3071b95890.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/s0a4iyrcihn-2f1cf225c83c377e">Anaconda Ft Bravion Mc</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/luttyneika256">lutty neika</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:59</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Anaconda Ft Bravion Mc" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Anaconda Ft Bravion Mc" type="button" id="radix-_R_1jar5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Nakupenda">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/32489846f79071ad.jpg 32w, /site-assets/32489846f79071ad.jpg 48w, /site-assets/32489846f79071ad.jpg 64w, /site-assets/32489846f79071ad.jpg 96w, /site-assets/fb2cb294193ac0bf.jpg 384w, /site-assets/fb2cb294193ac0bf.jpg 640w, /site-assets/fb2cb294193ac0bf.jpg 750w, /site-assets/fb2cb294193ac0bf.jpg 828w, /site-assets/fb2cb294193ac0bf.jpg 1080w, /site-assets/fb2cb294193ac0bf.jpg 1200w, /site-assets/fb2cb294193ac0bf.jpg 1920w, /site-assets/fb2cb294193ac0bf.jpg 2048w, /site-assets/fb2cb294193ac0bf.jpg 3840w" src="/site-assets/fb2cb294193ac0bf.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/svgt09sezem-8366e432b37947ad">Nakupenda</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/fillemutoni">fille music</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:45</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Nakupenda" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Nakupenda" type="button" id="radix-_R_1jir5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ngalo Ngalo">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/3de0ca258e14b118.jpg 32w, /site-assets/3de0ca258e14b118.jpg 48w, /site-assets/3de0ca258e14b118.jpg 64w, /site-assets/3de0ca258e14b118.jpg 96w, /site-assets/e7e4bcf4fb690aaf.jpg 384w, /site-assets/e7e4bcf4fb690aaf.jpg 640w, /site-assets/e7e4bcf4fb690aaf.jpg 750w, /site-assets/e7e4bcf4fb690aaf.jpg 828w, /site-assets/e7e4bcf4fb690aaf.jpg 1080w, /site-assets/e7e4bcf4fb690aaf.jpg 1200w, /site-assets/e7e4bcf4fb690aaf.jpg 1920w, /site-assets/e7e4bcf4fb690aaf.jpg 2048w, /site-assets/e7e4bcf4fb690aaf.jpg 3840w" src="/site-assets/e7e4bcf4fb690aaf.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/zwm86lug9mo-d83eff5b263079a8">Ngalo Ngalo</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/ivanwabwire">da agent</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:58</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Ngalo Ngalo" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ngalo Ngalo" type="button" id="radix-_R_1jqr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Nakupenda">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/8323e7173dd12541.jpg 32w, /site-assets/8323e7173dd12541.jpg 48w, /site-assets/8323e7173dd12541.jpg 64w, /site-assets/8323e7173dd12541.jpg 96w, /site-assets/ffba3ca232047203.jpg 384w, /site-assets/ffba3ca232047203.jpg 640w, /site-assets/ffba3ca232047203.jpg 750w, /site-assets/ffba3ca232047203.jpg 828w, /site-assets/ffba3ca232047203.jpg 1080w, /site-assets/ffba3ca232047203.jpg 1200w, /site-assets/ffba3ca232047203.jpg 1920w, /site-assets/ffba3ca232047203.jpg 2048w, /site-assets/ffba3ca232047203.jpg 3840w" src="/site-assets/ffba3ca232047203.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/5pj7k9dbtrm-e53628fa793ad26b">Nakupenda</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/tracymirembe">tracy melon</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:55</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Nakupenda" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Nakupenda" type="button" id="radix-_R_1k2r5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play See You Tonight ft Cindy">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/1de1f77008b29c24.jpg 32w, /site-assets/1de1f77008b29c24.jpg 48w, /site-assets/1de1f77008b29c24.jpg 64w, /site-assets/1de1f77008b29c24.jpg 96w, /site-assets/0f28f408142d5d77.jpg 384w, /site-assets/0f28f408142d5d77.jpg 640w, /site-assets/0f28f408142d5d77.jpg 750w, /site-assets/0f28f408142d5d77.jpg 828w, /site-assets/0f28f408142d5d77.jpg 1080w, /site-assets/0f28f408142d5d77.jpg 1200w, /site-assets/0f28f408142d5d77.jpg 1920w, /site-assets/0f28f408142d5d77.jpg 2048w, /site-assets/0f28f408142d5d77.jpg 3840w" src="/site-assets/0f28f408142d5d77.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/cb5fbjjx9ak-89c38d5e9878b23e">See You Tonight ft Cindy</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/diagramevolution">omega 256</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:24</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like See You Tonight ft Cindy" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for See You Tonight ft Cindy" type="button" id="radix-_R_1kar5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Abatabaazi">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/7e509e444f5f85d7.jpg 32w, /site-assets/7e509e444f5f85d7.jpg 48w, /site-assets/7e509e444f5f85d7.jpg 64w, /site-assets/7e509e444f5f85d7.jpg 96w, /site-assets/94470a8b6283e801.jpg 384w, /site-assets/94470a8b6283e801.jpg 640w, /site-assets/94470a8b6283e801.jpg 750w, /site-assets/94470a8b6283e801.jpg 828w, /site-assets/94470a8b6283e801.jpg 1080w, /site-assets/94470a8b6283e801.jpg 1200w, /site-assets/94470a8b6283e801.jpg 1920w, /site-assets/94470a8b6283e801.jpg 2048w, /site-assets/94470a8b6283e801.jpg 3840w" src="/site-assets/94470a8b6283e801.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/9wlfminb3am-1aaf6343c6e7b818">Abatabaazi</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/samasojah">sama sojah</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:58</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Abatabaazi" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Abatabaazi" type="button" id="radix-_R_1kir5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Omukono gwo ft Lydia Jazmine">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a515fc1ceeefa1d3.png 32w, /site-assets/a515fc1ceeefa1d3.png 48w, /site-assets/a515fc1ceeefa1d3.png 64w, /site-assets/a515fc1ceeefa1d3.png 96w, /site-assets/28e8b9f232eaaf21.png 384w, /site-assets/28e8b9f232eaaf21.png 640w, /site-assets/28e8b9f232eaaf21.png 750w, /site-assets/28e8b9f232eaaf21.png 828w, /site-assets/28e8b9f232eaaf21.png 1080w, /site-assets/28e8b9f232eaaf21.png 1200w, /site-assets/28e8b9f232eaaf21.png 1920w, /site-assets/28e8b9f232eaaf21.png 2048w, /site-assets/28e8b9f232eaaf21.png 3840w" src="/site-assets/28e8b9f232eaaf21.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/d2jtrchmv6z-b0ee3a4a73a74319">Omukono gwo ft Lydia Jazmine</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/magictouch">dj magic touch</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:06</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Omukono gwo ft Lydia Jazmine" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Omukono gwo ft Lydia Jazmine" type="button" id="radix-_R_1kqr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Sam Wange ft Sheebah">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/24589eae334f9bc9.jpg 32w, /site-assets/24589eae334f9bc9.jpg 48w, /site-assets/24589eae334f9bc9.jpg 64w, /site-assets/24589eae334f9bc9.jpg 96w, /site-assets/a6b465f64c1ec362.jpg 384w, /site-assets/a6b465f64c1ec362.jpg 640w, /site-assets/a6b465f64c1ec362.jpg 750w, /site-assets/a6b465f64c1ec362.jpg 828w, /site-assets/a6b465f64c1ec362.jpg 1080w, /site-assets/a6b465f64c1ec362.jpg 1200w, /site-assets/a6b465f64c1ec362.jpg 1920w, /site-assets/a6b465f64c1ec362.jpg 2048w, /site-assets/a6b465f64c1ec362.jpg 3840w" src="/site-assets/a6b465f64c1ec362.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/eldzdmzwmiw-aa42c7721e06af67">Sam Wange ft Sheebah</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/daddyandre">daddy andre</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:42</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Sam Wange ft Sheebah" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Sam Wange ft Sheebah" type="button" id="radix-_R_1l2r5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Very Wello Ft Pr Wilson Bugembe">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/8bcf9987fbd8d024.jpg 32w, /site-assets/8bcf9987fbd8d024.jpg 48w, /site-assets/8bcf9987fbd8d024.jpg 64w, /site-assets/8bcf9987fbd8d024.jpg 96w, /site-assets/e07f8c3b9351b399.jpg 384w, /site-assets/e07f8c3b9351b399.jpg 640w, /site-assets/e07f8c3b9351b399.jpg 750w, /site-assets/e07f8c3b9351b399.jpg 828w, /site-assets/e07f8c3b9351b399.jpg 1080w, /site-assets/e07f8c3b9351b399.jpg 1200w, /site-assets/e07f8c3b9351b399.jpg 1920w, /site-assets/e07f8c3b9351b399.jpg 2048w, /site-assets/e07f8c3b9351b399.jpg 3840w" src="/site-assets/e07f8c3b9351b399.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ynzhcj8htwj-1e92ac3146bf0104">Very Wello Ft Pr Wilson Bugembe</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/damascossesanga">damasco ssesanga</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:36</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Very Wello Ft Pr Wilson Bugembe" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Very Wello Ft Pr Wilson Bugembe" type="button" id="radix-_R_1lar5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                    </ol>
                  </div>
                </div>
                <div className={"flex-1 text-sm \x6futline-none px-2 \x64ata-[\x73tate=\x69nactive]:\x68idden"} data-state={activeTab === "recent" ? "active" : "inactive"} hidden={activeTab !== "recent"} data-orientation="horizontal" style={{ display: activeTab === "recent" ? "block" : "none" }} role="tabpanel" aria-labelledby="radix-_R_15bsnl5tbb_-trigger-recent" id="radix-_R_15bsnl5tbb_-content-recent" tabIndex={0}>
                  <div className="flex flex-col gap-4">
                    <ol className="flex flex-col" aria-label="Recently added songs">
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play DREAMS _OCTIN SMITH FT KERONZ PRO">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/e6029794f299129d.webp 32w, /site-assets/e6029794f299129d.webp 48w, /site-assets/e6029794f299129d.webp 64w, /site-assets/e6029794f299129d.webp 96w, /site-assets/0ff392665474d39d.jpg 384w, /site-assets/0ff392665474d39d.jpg 640w, /site-assets/0ff392665474d39d.jpg 750w, /site-assets/0ff392665474d39d.jpg 828w, /site-assets/0ff392665474d39d.jpg 1080w, /site-assets/0ff392665474d39d.jpg 1200w, /site-assets/0ff392665474d39d.jpg 1920w, /site-assets/0ff392665474d39d.jpg 2048w, /site-assets/0ff392665474d39d.jpg 3840w" src="/site-assets/0ff392665474d39d.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/tmn9hxnqmgd-ff0653455e5133ac">DREAMS _OCTIN SMITH FT KERONZ PRO</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/keronzpro256">keronz pro 256</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:40</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like DREAMS _OCTIN SMITH FT KERONZ PRO" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for DREAMS _OCTIN SMITH FT KERONZ PRO" type="button" id="radix-_R_1gbb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play We rolling">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a999e364aeeb90b7.webp 32w, /site-assets/a999e364aeeb90b7.webp 48w, /site-assets/a999e364aeeb90b7.webp 64w, /site-assets/a999e364aeeb90b7.webp 96w, /site-assets/14dd8e8a5ef978f9.jpg 384w, /site-assets/14dd8e8a5ef978f9.jpg 640w, /site-assets/14dd8e8a5ef978f9.jpg 750w, /site-assets/14dd8e8a5ef978f9.jpg 828w, /site-assets/14dd8e8a5ef978f9.jpg 1080w, /site-assets/14dd8e8a5ef978f9.jpg 1200w, /site-assets/14dd8e8a5ef978f9.jpg 1920w, /site-assets/14dd8e8a5ef978f9.jpg 2048w, /site-assets/14dd8e8a5ef978f9.jpg 3840w" src="/site-assets/14dd8e8a5ef978f9.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/dnm2eqp3lzs-405ef7d5ef64dd5e">We rolling</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/bennet">2k bennet</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>4:39</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like We rolling" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for We rolling" type="button" id="radix-_R_1gjb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play NTOBYA _BOWZEL FT KERONZ PRO">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/139ca0b5c918a143.webp 32w, /site-assets/139ca0b5c918a143.webp 48w, /site-assets/139ca0b5c918a143.webp 64w, /site-assets/139ca0b5c918a143.webp 96w, /site-assets/a43bb0a50e6e22cc.jpg 384w, /site-assets/a43bb0a50e6e22cc.jpg 640w, /site-assets/a43bb0a50e6e22cc.jpg 750w, /site-assets/a43bb0a50e6e22cc.jpg 828w, /site-assets/a43bb0a50e6e22cc.jpg 1080w, /site-assets/a43bb0a50e6e22cc.jpg 1200w, /site-assets/a43bb0a50e6e22cc.jpg 1920w, /site-assets/a43bb0a50e6e22cc.jpg 2048w, /site-assets/a43bb0a50e6e22cc.jpg 3840w" src="/site-assets/a43bb0a50e6e22cc.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/h2jbgd39rlf-faf9c4d15c5ca69f">NTOBYA _BOWZEL FT KERONZ PRO</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/keronzpro256">keronz pro 256</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:44</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like NTOBYA _BOWZEL FT KERONZ PRO" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for NTOBYA _BOWZEL FT KERONZ PRO" type="button" id="radix-_R_1grb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Love - Lucky Starr Official Audio">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a0db8c44c5c46690.webp 32w, /site-assets/a0db8c44c5c46690.webp 48w, /site-assets/a0db8c44c5c46690.webp 64w, /site-assets/a0db8c44c5c46690.webp 96w, /site-assets/fc765104b4d540f8.jpg 384w, /site-assets/fc765104b4d540f8.jpg 640w, /site-assets/fc765104b4d540f8.jpg 750w, /site-assets/fc765104b4d540f8.jpg 828w, /site-assets/fc765104b4d540f8.jpg 1080w, /site-assets/fc765104b4d540f8.jpg 1200w, /site-assets/fc765104b4d540f8.jpg 1920w, /site-assets/fc765104b4d540f8.jpg 2048w, /site-assets/fc765104b4d540f8.jpg 3840w" src="/site-assets/fc765104b4d540f8.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ztp0zupjiip-c3756accda2223f5">Love - Lucky Starr Official Audio</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/luckystarr">lucky starr</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:21</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Love - Lucky Starr Official Audio" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Love - Lucky Starr Official Audio" type="button" id="radix-_R_1h3b5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Kamar Ne by King Me D'vybe ft Bad zilla">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/36900a67562d8bed.webp 32w, /site-assets/36900a67562d8bed.webp 48w, /site-assets/36900a67562d8bed.webp 64w, /site-assets/36900a67562d8bed.webp 96w, /site-assets/067ed0c07efe9853.png 384w, /site-assets/067ed0c07efe9853.png 640w, /site-assets/067ed0c07efe9853.png 750w, /site-assets/067ed0c07efe9853.png 828w, /site-assets/067ed0c07efe9853.png 1080w, /site-assets/067ed0c07efe9853.png 1200w, /site-assets/067ed0c07efe9853.png 1920w, /site-assets/067ed0c07efe9853.png 2048w, /site-assets/067ed0c07efe9853.png 3840w" src="/site-assets/067ed0c07efe9853.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/maffmmloyln-39ac1ed803aa3ce4">Kamar Ne by King Me D'vybe ft Bad zilla</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/2233">king me d'vybe</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:54</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Kamar Ne by King Me D'vybe ft Bad zilla" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Kamar Ne by King Me D'vybe ft Bad zilla" type="button" id="radix-_R_1hbb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Bin Ilara By King Me D'vybe ft Rapper Kid">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/683e735d27a40666.webp 32w, /site-assets/683e735d27a40666.webp 48w, /site-assets/683e735d27a40666.webp 64w, /site-assets/683e735d27a40666.webp 96w, /site-assets/0053e0fc975d5300.png 384w, /site-assets/0053e0fc975d5300.png 640w, /site-assets/0053e0fc975d5300.png 750w, /site-assets/0053e0fc975d5300.png 828w, /site-assets/0053e0fc975d5300.png 1080w, /site-assets/0053e0fc975d5300.png 1200w, /site-assets/0053e0fc975d5300.png 1920w, /site-assets/0053e0fc975d5300.png 2048w, /site-assets/0053e0fc975d5300.png 3840w" src="/site-assets/0053e0fc975d5300.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/9z90f838uqx-f1a1689d76a548b5">Bin Ilara By King Me D'vybe ft Rapper Kid</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/2233">king me d'vybe</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:59</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Bin Ilara By King Me D'vybe ft Rapper Kid" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Bin Ilara By King Me D'vybe ft Rapper Kid" type="button" id="radix-_R_1hjb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Wek Ebed Ann by King Me D'vybe ft Whistle Kid">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/40cde8b5242997b4.webp 32w, /site-assets/40cde8b5242997b4.webp 48w, /site-assets/40cde8b5242997b4.webp 64w, /site-assets/40cde8b5242997b4.webp 96w, /site-assets/18be0caf2293f522.png 384w, /site-assets/18be0caf2293f522.png 640w, /site-assets/18be0caf2293f522.png 750w, /site-assets/18be0caf2293f522.png 828w, /site-assets/18be0caf2293f522.png 1080w, /site-assets/18be0caf2293f522.png 1200w, /site-assets/18be0caf2293f522.png 1920w, /site-assets/18be0caf2293f522.png 2048w, /site-assets/18be0caf2293f522.png 3840w" src="/site-assets/18be0caf2293f522.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/2swfnx7pckh-fdaa8a67e3006aae">Wek Ebed Ann by King Me D'vybe ft Whistle Kid</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/2233">king me d'vybe</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:53</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Wek Ebed Ann by King Me D'vybe ft Whistle Kid" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Wek Ebed Ann by King Me D'vybe ft Whistle Kid" type="button" id="radix-_R_1hrb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Acopu Ngo By King Me D'vybe">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/f24cdee421ca37ce.webp 32w, /site-assets/f24cdee421ca37ce.webp 48w, /site-assets/f24cdee421ca37ce.webp 64w, /site-assets/f24cdee421ca37ce.webp 96w, /site-assets/b0c73fcc10f156b1.png 384w, /site-assets/b0c73fcc10f156b1.png 640w, /site-assets/b0c73fcc10f156b1.png 750w, /site-assets/b0c73fcc10f156b1.png 828w, /site-assets/b0c73fcc10f156b1.png 1080w, /site-assets/b0c73fcc10f156b1.png 1200w, /site-assets/b0c73fcc10f156b1.png 1920w, /site-assets/b0c73fcc10f156b1.png 2048w, /site-assets/b0c73fcc10f156b1.png 3840w" src="/site-assets/b0c73fcc10f156b1.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/rjqexqrkmdz-a20895b01b85a8d3">Acopu Ngo By King Me D'vybe</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/2233">king me d'vybe</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:32</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Acopu Ngo By King Me D'vybe" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Acopu Ngo By King Me D'vybe" type="button" id="radix-_R_1i3b5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Weka Gira By King Me D'vybe ft Charry Cool">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/3452636e2ebc7bcd.webp 32w, /site-assets/3452636e2ebc7bcd.webp 48w, /site-assets/3452636e2ebc7bcd.webp 64w, /site-assets/3452636e2ebc7bcd.webp 96w, /site-assets/391cb54db0645fef.jpg 384w, /site-assets/391cb54db0645fef.jpg 640w, /site-assets/391cb54db0645fef.jpg 750w, /site-assets/391cb54db0645fef.jpg 828w, /site-assets/391cb54db0645fef.jpg 1080w, /site-assets/391cb54db0645fef.jpg 1200w, /site-assets/391cb54db0645fef.jpg 1920w, /site-assets/391cb54db0645fef.jpg 2048w, /site-assets/391cb54db0645fef.jpg 3840w" src="/site-assets/391cb54db0645fef.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/fzysvewfaid-098afbb1d1e587d9">Weka Gira By King Me D'vybe ft Charry Cool</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/2233">king me d'vybe</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:33</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Weka Gira By King Me D'vybe ft Charry Cool" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Weka Gira By King Me D'vybe ft Charry Cool" type="button" id="radix-_R_1ibb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Come over (bin doo) by King Me D'vybe ft Rapper Kid xBig Ragz">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/826f5156d1d7b036.webp 32w, /site-assets/826f5156d1d7b036.webp 48w, /site-assets/826f5156d1d7b036.webp 64w, /site-assets/826f5156d1d7b036.webp 96w, /site-assets/566ab0d42ab3bb78.png 384w, /site-assets/566ab0d42ab3bb78.png 640w, /site-assets/566ab0d42ab3bb78.png 750w, /site-assets/566ab0d42ab3bb78.png 828w, /site-assets/566ab0d42ab3bb78.png 1080w, /site-assets/566ab0d42ab3bb78.png 1200w, /site-assets/566ab0d42ab3bb78.png 1920w, /site-assets/566ab0d42ab3bb78.png 2048w, /site-assets/566ab0d42ab3bb78.png 3840w" src="/site-assets/566ab0d42ab3bb78.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/c6yv93lilfm-d29bf2894cc4198f">Come over (bin doo) by King Me D'vybe ft Rapper Kid xBig Ragz</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/2233">king me d'vybe</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:48</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Come over (bin doo) by King Me D'vybe ft Rapper Kid xBig Ragz" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Come over (bin doo) by King Me D'vybe ft Rapper Kid xBig Ragz" type="button" id="radix-_R_1ijb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Kwo Loyo By King Me D'vybe Ft Pop j">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/843c43f7bd1d7430.webp 32w, /site-assets/843c43f7bd1d7430.webp 48w, /site-assets/843c43f7bd1d7430.webp 64w, /site-assets/843c43f7bd1d7430.webp 96w, /site-assets/34665ee18d408a46.png 384w, /site-assets/34665ee18d408a46.png 640w, /site-assets/34665ee18d408a46.png 750w, /site-assets/34665ee18d408a46.png 828w, /site-assets/34665ee18d408a46.png 1080w, /site-assets/34665ee18d408a46.png 1200w, /site-assets/34665ee18d408a46.png 1920w, /site-assets/34665ee18d408a46.png 2048w, /site-assets/34665ee18d408a46.png 3840w" src="/site-assets/34665ee18d408a46.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/sybwngcaknb-c77ec7f58f22a89d">Kwo Loyo By King Me D'vybe Ft Pop j</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/2233">king me d'vybe</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:11</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Kwo Loyo By King Me D'vybe Ft Pop j" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Kwo Loyo By King Me D'vybe Ft Pop j" type="button" id="radix-_R_1irb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Pimar By King Me D'vybe">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/af0548d7fd83e807.webp 32w, /site-assets/af0548d7fd83e807.webp 48w, /site-assets/af0548d7fd83e807.webp 64w, /site-assets/af0548d7fd83e807.webp 96w, /site-assets/613f1f3cd2e2b92e.jpg 384w, /site-assets/613f1f3cd2e2b92e.jpg 640w, /site-assets/613f1f3cd2e2b92e.jpg 750w, /site-assets/613f1f3cd2e2b92e.jpg 828w, /site-assets/613f1f3cd2e2b92e.jpg 1080w, /site-assets/613f1f3cd2e2b92e.jpg 1200w, /site-assets/613f1f3cd2e2b92e.jpg 1920w, /site-assets/613f1f3cd2e2b92e.jpg 2048w, /site-assets/613f1f3cd2e2b92e.jpg 3840w" src="/site-assets/613f1f3cd2e2b92e.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/dr00ldbdtpn-a33d1aa091023134">Pimar By King Me D'vybe</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/2233">king me d'vybe</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:40</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Pimar By King Me D'vybe" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Pimar By King Me D'vybe" type="button" id="radix-_R_1j3b5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Cold drill">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/cb761cc693352959.webp 32w, /site-assets/cb761cc693352959.webp 48w, /site-assets/cb761cc693352959.webp 64w, /site-assets/cb761cc693352959.webp 96w, /site-assets/7356590bc437bb0d.jpg 384w, /site-assets/7356590bc437bb0d.jpg 640w, /site-assets/7356590bc437bb0d.jpg 750w, /site-assets/7356590bc437bb0d.jpg 828w, /site-assets/7356590bc437bb0d.jpg 1080w, /site-assets/7356590bc437bb0d.jpg 1200w, /site-assets/7356590bc437bb0d.jpg 1920w, /site-assets/7356590bc437bb0d.jpg 2048w, /site-assets/7356590bc437bb0d.jpg 3840w" src="/site-assets/7356590bc437bb0d.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/c9szxkk0up8-c81a66706a477fcf">Cold drill</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/bennet">2k bennet</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:17</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Cold drill" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Cold drill" type="button" id="radix-_R_1jbb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play slide">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/cb761cc693352959.webp 32w, /site-assets/cb761cc693352959.webp 48w, /site-assets/cb761cc693352959.webp 64w, /site-assets/cb761cc693352959.webp 96w, /site-assets/7356590bc437bb0d.jpg 384w, /site-assets/7356590bc437bb0d.jpg 640w, /site-assets/7356590bc437bb0d.jpg 750w, /site-assets/7356590bc437bb0d.jpg 828w, /site-assets/7356590bc437bb0d.jpg 1080w, /site-assets/7356590bc437bb0d.jpg 1200w, /site-assets/7356590bc437bb0d.jpg 1920w, /site-assets/7356590bc437bb0d.jpg 2048w, /site-assets/7356590bc437bb0d.jpg 3840w" src="/site-assets/7356590bc437bb0d.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/apt9zpvocy3-8d11efdae1ce69c3">slide</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/bennet">2k bennet</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:24</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like slide" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for slide" type="button" id="radix-_R_1jjb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Kuma Bed Se">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/af0548d7fd83e807.webp 32w, /site-assets/af0548d7fd83e807.webp 48w, /site-assets/af0548d7fd83e807.webp 64w, /site-assets/af0548d7fd83e807.webp 96w, /site-assets/613f1f3cd2e2b92e.jpg 384w, /site-assets/613f1f3cd2e2b92e.jpg 640w, /site-assets/613f1f3cd2e2b92e.jpg 750w, /site-assets/613f1f3cd2e2b92e.jpg 828w, /site-assets/613f1f3cd2e2b92e.jpg 1080w, /site-assets/613f1f3cd2e2b92e.jpg 1200w, /site-assets/613f1f3cd2e2b92e.jpg 1920w, /site-assets/613f1f3cd2e2b92e.jpg 2048w, /site-assets/613f1f3cd2e2b92e.jpg 3840w" src="/site-assets/613f1f3cd2e2b92e.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/opv2xpqojou-03faa9eb789832a7">Kuma Bed Se</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/2233">king me d'vybe</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:12</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Kuma Bed Se" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Kuma Bed Se" type="button" id="radix-_R_1jrb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Style pa myel By King Me D'vybe">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/ba6ac569ce9703fe.webp 32w, /site-assets/ba6ac569ce9703fe.webp 48w, /site-assets/ba6ac569ce9703fe.webp 64w, /site-assets/ba6ac569ce9703fe.webp 96w, /site-assets/724ae003e212439b.png 384w, /site-assets/724ae003e212439b.png 640w, /site-assets/724ae003e212439b.png 750w, /site-assets/724ae003e212439b.png 828w, /site-assets/724ae003e212439b.png 1080w, /site-assets/724ae003e212439b.png 1200w, /site-assets/724ae003e212439b.png 1920w, /site-assets/724ae003e212439b.png 2048w, /site-assets/724ae003e212439b.png 3840w" src="/site-assets/724ae003e212439b.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/zbs7nlg9yex-bc3debecd03fae9b">Style pa myel By King Me D'vybe</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/2233">king me d'vybe</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:46</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Style pa myel By King Me D'vybe" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Style pa myel By King Me D'vybe" type="button" id="radix-_R_1k3b5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Binji">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/79eba8ad1aa43bb9.webp 32w, /site-assets/79eba8ad1aa43bb9.webp 48w, /site-assets/79eba8ad1aa43bb9.webp 64w, /site-assets/79eba8ad1aa43bb9.webp 96w, /site-assets/166a0f88113eb6c4.jpg 384w, /site-assets/166a0f88113eb6c4.jpg 640w, /site-assets/166a0f88113eb6c4.jpg 750w, /site-assets/166a0f88113eb6c4.jpg 828w, /site-assets/166a0f88113eb6c4.jpg 1080w, /site-assets/166a0f88113eb6c4.jpg 1200w, /site-assets/166a0f88113eb6c4.jpg 1920w, /site-assets/166a0f88113eb6c4.jpg 2048w, /site-assets/166a0f88113eb6c4.jpg 3840w" src="/site-assets/166a0f88113eb6c4.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/poc18q7tjz8-c24719f2aeb2a3c4">Binji</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/chrismeddyofficialmusic">chris meddy official</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:17</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Binji" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Binji" type="button" id="radix-_R_1kbb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Daily">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/796ada478d6f9a8c.webp 32w, /site-assets/796ada478d6f9a8c.webp 48w, /site-assets/796ada478d6f9a8c.webp 64w, /site-assets/796ada478d6f9a8c.webp 96w, /site-assets/9cdae1f31e7ac77f.jpg 384w, /site-assets/9cdae1f31e7ac77f.jpg 640w, /site-assets/9cdae1f31e7ac77f.jpg 750w, /site-assets/9cdae1f31e7ac77f.jpg 828w, /site-assets/9cdae1f31e7ac77f.jpg 1080w, /site-assets/9cdae1f31e7ac77f.jpg 1200w, /site-assets/9cdae1f31e7ac77f.jpg 1920w, /site-assets/9cdae1f31e7ac77f.jpg 2048w, /site-assets/9cdae1f31e7ac77f.jpg 3840w" src="/site-assets/9cdae1f31e7ac77f.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/mkfimc7tml7-4aa67dcf0851f969">Daily</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/bigragz52">big ragz</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:20</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Daily" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Daily" type="button" id="radix-_R_1kjb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play KAMPALA">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/8684db4ee7cd6721.webp 32w, /site-assets/8684db4ee7cd6721.webp 48w, /site-assets/8684db4ee7cd6721.webp 64w, /site-assets/8684db4ee7cd6721.webp 96w, /site-assets/eb33c53a1efe06bc.jpg 384w, /site-assets/eb33c53a1efe06bc.jpg 640w, /site-assets/eb33c53a1efe06bc.jpg 750w, /site-assets/eb33c53a1efe06bc.jpg 828w, /site-assets/eb33c53a1efe06bc.jpg 1080w, /site-assets/eb33c53a1efe06bc.jpg 1200w, /site-assets/eb33c53a1efe06bc.jpg 1920w, /site-assets/eb33c53a1efe06bc.jpg 2048w, /site-assets/eb33c53a1efe06bc.jpg 3840w" src="/site-assets/eb33c53a1efe06bc.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/56rj6cb14m2-b468f9fe88184148">KAMPALA</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/littonzama">litton zama</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:46</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like KAMPALA" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for KAMPALA" type="button" id="radix-_R_1krb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Lady Cardiardi B">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/3ace2e566a436bbe.webp 32w, /site-assets/3ace2e566a436bbe.webp 48w, /site-assets/3ace2e566a436bbe.webp 64w, /site-assets/3ace2e566a436bbe.webp 96w, /site-assets/9896fb7b1bce93e8.jpg 384w, /site-assets/9896fb7b1bce93e8.jpg 640w, /site-assets/9896fb7b1bce93e8.jpg 750w, /site-assets/9896fb7b1bce93e8.jpg 828w, /site-assets/9896fb7b1bce93e8.jpg 1080w, /site-assets/9896fb7b1bce93e8.jpg 1200w, /site-assets/9896fb7b1bce93e8.jpg 1920w, /site-assets/9896fb7b1bce93e8.jpg 2048w, /site-assets/9896fb7b1bce93e8.jpg 3840w" src="/site-assets/9896fb7b1bce93e8.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/xauqzyz8kir-0c382e0b39df074d">Lady Cardiardi B</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/omukamasalica">omukama salica</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:47</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Lady Cardiardi B" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Lady Cardiardi B" type="button" id="radix-_R_1l3b5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ikkokere">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a8234225c95d3cc6.webp 32w, /site-assets/a8234225c95d3cc6.webp 48w, /site-assets/a8234225c95d3cc6.webp 64w, /site-assets/a8234225c95d3cc6.webp 96w, /site-assets/7c68437d5b551348.jpg 384w, /site-assets/7c68437d5b551348.jpg 640w, /site-assets/7c68437d5b551348.jpg 750w, /site-assets/7c68437d5b551348.jpg 828w, /site-assets/7c68437d5b551348.jpg 1080w, /site-assets/7c68437d5b551348.jpg 1200w, /site-assets/7c68437d5b551348.jpg 1920w, /site-assets/7c68437d5b551348.jpg 2048w, /site-assets/7c68437d5b551348.jpg 3840w" src="/site-assets/7c68437d5b551348.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/qrh1pdfiyce-b9fe0dad62a3b581">Ikkokere</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/rinigediology">rinigedi</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>4:30</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Ikkokere" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ikkokere" type="button" id="radix-_R_1lbb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play SENTE">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/8684db4ee7cd6721.webp 32w, /site-assets/8684db4ee7cd6721.webp 48w, /site-assets/8684db4ee7cd6721.webp 64w, /site-assets/8684db4ee7cd6721.webp 96w, /site-assets/eb33c53a1efe06bc.jpg 384w, /site-assets/eb33c53a1efe06bc.jpg 640w, /site-assets/eb33c53a1efe06bc.jpg 750w, /site-assets/eb33c53a1efe06bc.jpg 828w, /site-assets/eb33c53a1efe06bc.jpg 1080w, /site-assets/eb33c53a1efe06bc.jpg 1200w, /site-assets/eb33c53a1efe06bc.jpg 1920w, /site-assets/eb33c53a1efe06bc.jpg 2048w, /site-assets/eb33c53a1efe06bc.jpg 3840w" src="/site-assets/eb33c53a1efe06bc.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/wpge3jmafly-97c133eba84ec04c">SENTE</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/littonzama">litton zama</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:29</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like SENTE" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for SENTE" type="button" id="radix-_R_1ljb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ndyeeno">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/c34c63b6a2a63172.webp 32w, /site-assets/c34c63b6a2a63172.webp 48w, /site-assets/c34c63b6a2a63172.webp 64w, /site-assets/c34c63b6a2a63172.webp 96w, /site-assets/f91f73f992089a3a.png 384w, /site-assets/f91f73f992089a3a.png 640w, /site-assets/f91f73f992089a3a.png 750w, /site-assets/f91f73f992089a3a.png 828w, /site-assets/f91f73f992089a3a.png 1080w, /site-assets/f91f73f992089a3a.png 1200w, /site-assets/f91f73f992089a3a.png 1920w, /site-assets/f91f73f992089a3a.png 2048w, /site-assets/f91f73f992089a3a.png 3840w" src="/site-assets/f91f73f992089a3a.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/hvorhhzteu6-86a790824dcc2eb6">Ndyeeno</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/riyoj">riyo j</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:53</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Ndyeeno" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ndyeeno" type="button" id="radix-_R_1lrb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Some More">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/5ed297c86e9f4d6f.webp 32w, /site-assets/5ed297c86e9f4d6f.webp 48w, /site-assets/5ed297c86e9f4d6f.webp 64w, /site-assets/5ed297c86e9f4d6f.webp 96w, /site-assets/13953f154066ee2a.jpg 384w, /site-assets/13953f154066ee2a.jpg 640w, /site-assets/13953f154066ee2a.jpg 750w, /site-assets/13953f154066ee2a.jpg 828w, /site-assets/13953f154066ee2a.jpg 1080w, /site-assets/13953f154066ee2a.jpg 1200w, /site-assets/13953f154066ee2a.jpg 1920w, /site-assets/13953f154066ee2a.jpg 2048w, /site-assets/13953f154066ee2a.jpg 3840w" src="/site-assets/13953f154066ee2a.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/bzkwbipmkni-530893ca6cb4b8a9">Some More</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/danflavour">dan flavour</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:00</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Some More" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Some More" type="button" id="radix-_R_1m3b5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Remedy">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/cf7f59ec38499907.webp 32w, /site-assets/cf7f59ec38499907.webp 48w, /site-assets/cf7f59ec38499907.webp 64w, /site-assets/cf7f59ec38499907.webp 96w, /site-assets/38766fd600a0a60e.png 384w, /site-assets/38766fd600a0a60e.png 640w, /site-assets/38766fd600a0a60e.png 750w, /site-assets/38766fd600a0a60e.png 828w, /site-assets/38766fd600a0a60e.png 1080w, /site-assets/38766fd600a0a60e.png 1200w, /site-assets/38766fd600a0a60e.png 1920w, /site-assets/38766fd600a0a60e.png 2048w, /site-assets/38766fd600a0a60e.png 3840w" src="/site-assets/38766fd600a0a60e.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/t69sbafhlwv-a42e8adecfbc5c76">Remedy</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/aksent">eyran music</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:04</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Remedy" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Remedy" type="button" id="radix-_R_1mbb5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                    </ol>
                    <button className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 h-8 gap-1.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 self-center rounded-full px-6"}>Load more</button>
                  </div>
                </div>
                <div className={"flex-1 text-sm \x6futline-none px-2 \x64ata-[\x73tate=\x69nactive]:\x68idden"} data-state={activeTab === "featured" ? "active" : "inactive"} hidden={activeTab !== "featured"} data-orientation="horizontal" style={{ display: activeTab === "featured" ? "block" : "none" }} role="tabpanel" aria-labelledby="radix-_R_15bsnl5tbb_-trigger-featured" id="radix-_R_15bsnl5tbb_-content-featured" tabIndex={0}>
                  <div className="flex flex-col gap-4">
                    <ol className="flex flex-col" aria-label="Featured songs">
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label={"Play Nzalina ft Kapeke, Spice Diana, Winnie Nwagi & Dax Vibez"}>
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/065e9958e52f302c.webp 32w, /site-assets/065e9958e52f302c.webp 48w, /site-assets/065e9958e52f302c.webp 64w, /site-assets/065e9958e52f302c.webp 96w, /site-assets/a14023e29a2a7432.jpg 384w, /site-assets/a14023e29a2a7432.jpg 640w, /site-assets/a14023e29a2a7432.jpg 750w, /site-assets/a14023e29a2a7432.jpg 828w, /site-assets/a14023e29a2a7432.jpg 1080w, /site-assets/a14023e29a2a7432.jpg 1200w, /site-assets/a14023e29a2a7432.jpg 1920w, /site-assets/a14023e29a2a7432.jpg 2048w, /site-assets/a14023e29a2a7432.jpg 3840w" src="/site-assets/a14023e29a2a7432.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/p92ozu99a8x-268194a8860bf223">Nzalina ft Kapeke, Spice Diana, Winnie Nwagi &amp; Dax Vibez</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/feffebussimusic">feffe bussi</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>4:05</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label={"Like Nzalina ft Kapeke, Spice Diana, Winnie Nwagi & Dax Vibez"} aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label={"More options for Nzalina ft Kapeke, Spice Diana, Winnie Nwagi & Dax Vibez"} type="button" id="radix-_R_1gbr5bsnl5tbb_" aria-haspopup="menu" aria-expanded="false" data-state="closed">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play With You ft Ceaserous">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/e8451f56c99721a4.webp 32w, /site-assets/e8451f56c99721a4.webp 48w, /site-assets/e8451f56c99721a4.webp 64w, /site-assets/e8451f56c99721a4.webp 96w, /site-assets/222c7a695c96330d.jpg 384w, /site-assets/222c7a695c96330d.jpg 640w, /site-assets/222c7a695c96330d.jpg 750w, /site-assets/222c7a695c96330d.jpg 828w, /site-assets/222c7a695c96330d.jpg 1080w, /site-assets/222c7a695c96330d.jpg 1200w, /site-assets/222c7a695c96330d.jpg 1920w, /site-assets/222c7a695c96330d.jpg 2048w, /site-assets/222c7a695c96330d.jpg 3840w" src="/site-assets/222c7a695c96330d.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/682ywqrlc5p-be0ebd92616d4f73">With You ft Ceaserous</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/preshmuzic">presh muzic</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:53</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like With You ft Ceaserous" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for With You ft Ceaserous" type="button" id="radix-_R_1gjr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Play Rewind">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/5106972c873dc25d.webp 32w, /site-assets/5106972c873dc25d.webp 48w, /site-assets/5106972c873dc25d.webp 64w, /site-assets/5106972c873dc25d.webp 96w, /site-assets/30610cd85496298d.jpg 384w, /site-assets/30610cd85496298d.jpg 640w, /site-assets/30610cd85496298d.jpg 750w, /site-assets/30610cd85496298d.jpg 828w, /site-assets/30610cd85496298d.jpg 1080w, /site-assets/30610cd85496298d.jpg 1200w, /site-assets/30610cd85496298d.jpg 1920w, /site-assets/30610cd85496298d.jpg 2048w, /site-assets/30610cd85496298d.jpg 3840w" src="/site-assets/30610cd85496298d.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/mspsrrybbjf-b26796738ecc7d27">Play Rewind</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/ceaserousmusic">ceaserous music</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:33</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Play Rewind" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Play Rewind" type="button" id="radix-_R_1grr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play At My Door">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/31f7f520ba683db5.webp 32w, /site-assets/31f7f520ba683db5.webp 48w, /site-assets/31f7f520ba683db5.webp 64w, /site-assets/31f7f520ba683db5.webp 96w, /site-assets/9bae8a5b06c39c4c.jpg 384w, /site-assets/9bae8a5b06c39c4c.jpg 640w, /site-assets/9bae8a5b06c39c4c.jpg 750w, /site-assets/9bae8a5b06c39c4c.jpg 828w, /site-assets/9bae8a5b06c39c4c.jpg 1080w, /site-assets/9bae8a5b06c39c4c.jpg 1200w, /site-assets/9bae8a5b06c39c4c.jpg 1920w, /site-assets/9bae8a5b06c39c4c.jpg 2048w, /site-assets/9bae8a5b06c39c4c.jpg 3840w" src="/site-assets/9bae8a5b06c39c4c.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/jg588hw9n0k-f4a60e826130d443">At My Door</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/daxvibez">dax vibez</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:09</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like At My Door" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for At My Door" type="button" id="radix-_R_1h3r5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Onzise ft Rema Namakula">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/43ca582f0d35a062.webp 32w, /site-assets/43ca582f0d35a062.webp 48w, /site-assets/43ca582f0d35a062.webp 64w, /site-assets/43ca582f0d35a062.webp 96w, /site-assets/54a65fc7f09dc8ae.jpg 384w, /site-assets/54a65fc7f09dc8ae.jpg 640w, /site-assets/54a65fc7f09dc8ae.jpg 750w, /site-assets/54a65fc7f09dc8ae.jpg 828w, /site-assets/54a65fc7f09dc8ae.jpg 1080w, /site-assets/54a65fc7f09dc8ae.jpg 1200w, /site-assets/54a65fc7f09dc8ae.jpg 1920w, /site-assets/54a65fc7f09dc8ae.jpg 2048w, /site-assets/54a65fc7f09dc8ae.jpg 3840w" src="/site-assets/54a65fc7f09dc8ae.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/uwk0lnluo1f-1c129324227b3e61">Onzise ft Rema Namakula</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/daxvibez">dax vibez</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:55</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Onzise ft Rema Namakula" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Onzise ft Rema Namakula" type="button" id="radix-_R_1hbr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Will You Marry Me">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/80fd46a68ee31b04.webp 32w, /site-assets/80fd46a68ee31b04.webp 48w, /site-assets/80fd46a68ee31b04.webp 64w, /site-assets/80fd46a68ee31b04.webp 96w, /site-assets/943c4ce1d15cd8cb.png 384w, /site-assets/943c4ce1d15cd8cb.png 640w, /site-assets/943c4ce1d15cd8cb.png 750w, /site-assets/943c4ce1d15cd8cb.png 828w, /site-assets/943c4ce1d15cd8cb.png 1080w, /site-assets/943c4ce1d15cd8cb.png 1200w, /site-assets/943c4ce1d15cd8cb.png 1920w, /site-assets/943c4ce1d15cd8cb.png 2048w, /site-assets/943c4ce1d15cd8cb.png 3840w" src="/site-assets/943c4ce1d15cd8cb.png" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/jjwrkjtcuy3-fb224a7ca95f47bc">Will You Marry Me</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/daddyandre">daddy andre</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:01</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Will You Marry Me" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Will You Marry Me" type="button" id="radix-_R_1hjr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Zuena">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/345fd8907ad04ec8.webp 32w, /site-assets/345fd8907ad04ec8.webp 48w, /site-assets/345fd8907ad04ec8.webp 64w, /site-assets/345fd8907ad04ec8.webp 96w, /site-assets/1cb17f62b7c44fe0.jpg 384w, /site-assets/1cb17f62b7c44fe0.jpg 640w, /site-assets/1cb17f62b7c44fe0.jpg 750w, /site-assets/1cb17f62b7c44fe0.jpg 828w, /site-assets/1cb17f62b7c44fe0.jpg 1080w, /site-assets/1cb17f62b7c44fe0.jpg 1200w, /site-assets/1cb17f62b7c44fe0.jpg 1920w, /site-assets/1cb17f62b7c44fe0.jpg 2048w, /site-assets/1cb17f62b7c44fe0.jpg 3840w" src="/site-assets/1cb17f62b7c44fe0.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/6aramqelvap-bd69ca1a53ea3f6f">Zuena</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/mikiewine">mikie wine</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:25</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Zuena" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Zuena" type="button" id="radix-_R_1hrr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ayagala remix ft Recho">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/ba9bc6fc3a210222.webp 32w, /site-assets/ba9bc6fc3a210222.webp 48w, /site-assets/ba9bc6fc3a210222.webp 64w, /site-assets/ba9bc6fc3a210222.webp 96w, /site-assets/88ed97569f665416.jpg 384w, /site-assets/88ed97569f665416.jpg 640w, /site-assets/88ed97569f665416.jpg 750w, /site-assets/88ed97569f665416.jpg 828w, /site-assets/88ed97569f665416.jpg 1080w, /site-assets/88ed97569f665416.jpg 1200w, /site-assets/88ed97569f665416.jpg 1920w, /site-assets/88ed97569f665416.jpg 2048w, /site-assets/88ed97569f665416.jpg 3840w" src="/site-assets/88ed97569f665416.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/wapahrybmq1-da55f1536cdd0895">Ayagala remix ft Recho</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/brianweiyz">brian weiyz</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:18</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Ayagala remix ft Recho" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ayagala remix ft Recho" type="button" id="radix-_R_1i3r5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Life ft Nessim">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/4a3d969aa1bc4385.webp 32w, /site-assets/4a3d969aa1bc4385.webp 48w, /site-assets/4a3d969aa1bc4385.webp 64w, /site-assets/4a3d969aa1bc4385.webp 96w, /site-assets/ec91e7b7f02726b2.jpg 384w, /site-assets/ec91e7b7f02726b2.jpg 640w, /site-assets/ec91e7b7f02726b2.jpg 750w, /site-assets/ec91e7b7f02726b2.jpg 828w, /site-assets/ec91e7b7f02726b2.jpg 1080w, /site-assets/ec91e7b7f02726b2.jpg 1200w, /site-assets/ec91e7b7f02726b2.jpg 1920w, /site-assets/ec91e7b7f02726b2.jpg 2048w, /site-assets/ec91e7b7f02726b2.jpg 3840w" src="/site-assets/ec91e7b7f02726b2.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/cxo9k3nmc2p-c9b3580c54ef106e">Life ft Nessim</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/b2centertainment">b2c entertainment</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:04</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Life ft Nessim" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Life ft Nessim" type="button" id="radix-_R_1ibr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Noteera ft Ray G">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a58fbe2959a70f4d.webp 32w, /site-assets/a58fbe2959a70f4d.webp 48w, /site-assets/a58fbe2959a70f4d.webp 64w, /site-assets/a58fbe2959a70f4d.webp 96w, /site-assets/26dac568a5b70786.jpg 384w, /site-assets/26dac568a5b70786.jpg 640w, /site-assets/26dac568a5b70786.jpg 750w, /site-assets/26dac568a5b70786.jpg 828w, /site-assets/26dac568a5b70786.jpg 1080w, /site-assets/26dac568a5b70786.jpg 1200w, /site-assets/26dac568a5b70786.jpg 1920w, /site-assets/26dac568a5b70786.jpg 2048w, /site-assets/26dac568a5b70786.jpg 3840w" src="/site-assets/26dac568a5b70786.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ombrxfxmnlh-5bc44d3e1fe70047">Noteera ft Ray G</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/feffebussimusic">feffe bussi</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:05</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Noteera ft Ray G" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Noteera ft Ray G" type="button" id="radix-_R_1ijr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Genda Okole">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/bdc0aa2bb0ece2fe.webp 32w, /site-assets/bdc0aa2bb0ece2fe.webp 48w, /site-assets/bdc0aa2bb0ece2fe.webp 64w, /site-assets/bdc0aa2bb0ece2fe.webp 96w, /site-assets/b183edc12895d498.jpg 384w, /site-assets/b183edc12895d498.jpg 640w, /site-assets/b183edc12895d498.jpg 750w, /site-assets/b183edc12895d498.jpg 828w, /site-assets/b183edc12895d498.jpg 1080w, /site-assets/b183edc12895d498.jpg 1200w, /site-assets/b183edc12895d498.jpg 1920w, /site-assets/b183edc12895d498.jpg 2048w, /site-assets/b183edc12895d498.jpg 3840w" src="/site-assets/b183edc12895d498.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/8dllhakyiir-92bbad29841c69d9">Genda Okole</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/rebeccajjingo">rebecca jjingo</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:28</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Genda Okole" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Genda Okole" type="button" id="radix-_R_1irr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Bampa">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/074e971c8c1e6063.webp 32w, /site-assets/074e971c8c1e6063.webp 48w, /site-assets/074e971c8c1e6063.webp 64w, /site-assets/074e971c8c1e6063.webp 96w, /site-assets/49ebc41eafde9287.jpg 384w, /site-assets/49ebc41eafde9287.jpg 640w, /site-assets/49ebc41eafde9287.jpg 750w, /site-assets/49ebc41eafde9287.jpg 828w, /site-assets/49ebc41eafde9287.jpg 1080w, /site-assets/49ebc41eafde9287.jpg 1200w, /site-assets/49ebc41eafde9287.jpg 1920w, /site-assets/49ebc41eafde9287.jpg 2048w, /site-assets/49ebc41eafde9287.jpg 3840w" src="/site-assets/49ebc41eafde9287.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/cbqztmcdwu7-1c49c6ae032d141d">Bampa</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/abushammie">nnabagereka</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:13</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Bampa" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Bampa" type="button" id="radix-_R_1j3r5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Indicator ft Yyper Ranking">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a80f72a23aa44afe.webp 32w, /site-assets/a80f72a23aa44afe.webp 48w, /site-assets/a80f72a23aa44afe.webp 64w, /site-assets/a80f72a23aa44afe.webp 96w, /site-assets/52ddae99d730ce0d.jpg 384w, /site-assets/52ddae99d730ce0d.jpg 640w, /site-assets/52ddae99d730ce0d.jpg 750w, /site-assets/52ddae99d730ce0d.jpg 828w, /site-assets/52ddae99d730ce0d.jpg 1080w, /site-assets/52ddae99d730ce0d.jpg 1200w, /site-assets/52ddae99d730ce0d.jpg 1920w, /site-assets/52ddae99d730ce0d.jpg 2048w, /site-assets/52ddae99d730ce0d.jpg 3840w" src="/site-assets/52ddae99d730ce0d.jpg" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/d6unzhvtix2-77652447a6ede544">Indicator ft Yyper Ranking</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/essymusicug">essymusic-ug</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:01</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Indicator ft Yyper Ranking" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Indicator ft Yyper Ranking" type="button" id="radix-_R_1jbr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Omugongo ft Nina Roz">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/8f8863cf15cc3f62.webp 32w, /site-assets/8f8863cf15cc3f62.webp 48w, /site-assets/8f8863cf15cc3f62.webp 64w, /site-assets/8f8863cf15cc3f62.webp 96w" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/ozia2ux0wvv-3f9a21bf3c4d21b9">Omugongo ft Nina Roz</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/feffebussimusic">feffe bussi</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:02</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Omugongo ft Nina Roz" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Omugongo ft Nina Roz" type="button" id="radix-_R_1jjr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Go remix ft Elijah Kitaka">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/d9bddbfa9f9e4c30.webp 32w, /site-assets/d9bddbfa9f9e4c30.webp 48w, /site-assets/d9bddbfa9f9e4c30.webp 64w, /site-assets/d9bddbfa9f9e4c30.webp 96w" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/bo1rleoosib-59470817e0f949b3">Go remix ft Elijah Kitaka</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/karolekasita">karole kasita</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:12</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Go remix ft Elijah Kitaka" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Go remix ft Elijah Kitaka" type="button" id="radix-_R_1jrr5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                      <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
                        <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ayibambe">
                          <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/4995a7a912d54e6e.webp 32w, /site-assets/4995a7a912d54e6e.webp 48w, /site-assets/4995a7a912d54e6e.webp 64w, /site-assets/4995a7a912d54e6e.webp 96w" />
                          <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                            <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                            </svg>
                          </span>
                        </button>
                        <div className="min-w-0 flex-1">
                          <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/nejkfvqierf-e6e24b4bd7a1e56b">Ayibambe</a>
                          <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/segmento">segmento</a>
                        </div>
                        <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:46</span>
                        <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Ayibambe" aria-haspopup="dialog">
                          <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
                          </svg>
                        </button>
                        <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ayibambe" type="button" id="radix-_R_1k3r5bsnl5tbb_" aria-haspopup="menu">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="1" />
                            <circle cx="19" cy="12" r="1" />
                            <circle cx="5" cy="12" r="1" />
                          </svg>
                        </button></ImportedSongMenu>
                      </li>
                    </ol>
                  </div>
                </div>
                <div className={"flex-1 text-sm \x6futline-none \x64ata-[\x73tate=\x69nactive]:\x68idden"} data-state={activeTab === "albums" ? "active" : "inactive"} hidden={activeTab !== "albums"} data-orientation="horizontal" style={{ display: activeTab === "albums" ? "block" : "none" }} role="tabpanel" aria-labelledby="radix-_R_15bsnl5tbb_-trigger-albums" id="radix-_R_15bsnl5tbb_-content-albums" tabIndex={0}>
                  <div className="flex flex-col gap-6">
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-6 px-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6" aria-label="Albums">
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/i3aor8xf3zt-cd89ce23cf97c842" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/507e81e7c55b50fb.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/i3aor8xf3zt-cd89ce23cf97c842">Olugendo Lwe Masaka</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/matialuyima">matia luyima</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/sp01it3ejcf-ea78e3d5f3c4c644" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/a76cebee36b7d1e8.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/sp01it3ejcf-ea78e3d5f3c4c644">Ssi Ddogo</a>
                            <p className="truncate text-xs text-muted-foreground capitalize"><a className="hover:text-foreground" href="/catherinekusasira">catherine kusasira</a> · 2025</p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/wkjbrsqshkn-cd6fe45208500a77" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/1229fd89617e1677.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/wkjbrsqshkn-cd6fe45208500a77">Ekibanja Kya Lakeeri</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/matialuyima">matia luyima</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/kndapkv1gfy-e27f3112195b813d" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/9e406f325ef70506.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/kndapkv1gfy-e27f3112195b813d">Freestyled</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/tufizzymusic">tufizzy music</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/cqdgsxshzhk-55b8777b9ebe101f" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/ce0432368b914b43.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/cqdgsxshzhk-55b8777b9ebe101f">Banka</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/kizitozavuga">kizito zavuga</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/rvhegwfdyxx-9f526ad336c5eb3d" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/a0c70d1ac85b1d74.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/rvhegwfdyxx-9f526ad336c5eb3d">Tindatine</a>
                            <p className="truncate text-xs text-muted-foreground capitalize"><a className="hover:text-foreground" href="/ladymariam">lady mariam</a> · 2025</p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/fpk5si8i9sy-e756a530d26b42bb" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/ec318327082cea35.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/fpk5si8i9sy-e756a530d26b42bb">Love Yomu Busiko</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/brownash">brown ash</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/q1qxzwhssw1-c7bd75a5e6d6de20" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/2887da09c13343c9.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/q1qxzwhssw1-c7bd75a5e6d6de20">20 Classic Collections Volume One</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/diplocksegawa">diplock segawa</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/uyix1vvxzld-b235bdca8f491d7e" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/b98c22649a800ac1.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/uyix1vvxzld-b235bdca8f491d7e">Stay</a>
                            <p className="truncate text-xs text-muted-foreground capitalize"><a className="hover:text-foreground" href="/mayanja">mayanja</a> · 2026</p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/7qfaeyqmwia-629d984c29064e7d" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/5472b94975e27788.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/7qfaeyqmwia-629d984c29064e7d">Mpulunguse</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/diananalubega">diana nalubega</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/mqvri4ddahu-9db2dcb76ef7cfe7" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/002ee003812adcb1.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/mqvri4ddahu-9db2dcb76ef7cfe7">Don Easy</a>
                            <p className="truncate text-xs text-muted-foreground capitalize"><a className="hover:text-foreground" href="/donsultaneasy">don sultan</a> · 2021</p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/z8mlyxgotvk-03a0a58384336161" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/e9b5bfe2a5f0cd1b.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/z8mlyxgotvk-03a0a58384336161">Dembe</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/joshbuxton">josh buxton</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/gii1svuuyti-54be71aff0db75a7" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/02f97abccd6fd7de.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/gii1svuuyti-54be71aff0db75a7">Mic Business</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/hatimanddokey1">hatim &amp; dokey</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/iqzfxkskx67-882a4111038b3bc7" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/8e89f66cede0feef.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/iqzfxkskx67-882a4111038b3bc7">Abakazi Abaguma</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/mesachsemakula">mesach semakula</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/wnvv0jn4dkn-e10fc125828693a7" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/002ee003812adcb1.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/wnvv0jn4dkn-e10fc125828693a7">Tugende</a>
                            <p className="truncate text-xs text-muted-foreground capitalize"><a className="hover:text-foreground" href="/davidlutalo">david lutalo</a> · 2020</p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/x2xyvvwxnrm-1f181456a69620b4" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/aec4f4b849deef23.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/x2xyvvwxnrm-1f181456a69620b4">The Diary</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/isaiahdestiny">isaiah destiny</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/ncdq1vdr7ms-3a3aa32202886cc6" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/2335571729046567.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/ncdq1vdr7ms-3a3aa32202886cc6">Dunia Weraba</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/livingstonekasozi">livingstone kasozi</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/jhrqyfnhf77-262c586c85caf7e7" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/b33694ea079f801f.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/jhrqyfnhf77-262c586c85caf7e7">Nababi Jesca</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/livingstonekasozi">livingstone kasozi</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/hlp2ecmm44r-66885846b7e87c66" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/002ee003812adcb1.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/hlp2ecmm44r-66885846b7e87c66">Green Light</a>
                            <p className="truncate text-xs text-muted-foreground capitalize"><a className="hover:text-foreground" href="/joshdee">josh dee</a> · 2025</p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/yn8keg2iwp2-49b50074bf6bcf6c" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/ed26bff25bca2a0f.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/yn8keg2iwp2-49b50074bf6bcf6c">DANCEHALL MAKER</a>
                            <p className="truncate text-xs text-muted-foreground capitalize"><a className="hover:text-foreground" href="/dancerboy">dancer boy</a> · 2025</p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/bfrfzorqgut-905ab5d0a7f81682" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/6a83cc4ffdb7e6d4.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/bfrfzorqgut-905ab5d0a7f81682">Champion</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/nyrovoice">nyro voice</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/1r0zky024g5-af31848f5141e058" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/7f42338644b283aa.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/1r0zky024g5-af31848f5141e058">Back With Game</a>
                            <p className="truncate text-xs text-muted-foreground capitalize"><a className="hover:text-foreground" href="/kiflex">kiflex</a> · 2023</p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/lxn9hzppxmu-d877cf8531f4f8b7" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/ee629ba5324c70f5.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/lxn9hzppxmu-d877cf8531f4f8b7">Manya W'okoma</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/pantherrebelug">panther rebel ug</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/6wplxhb19mr-75fe3035936d4889" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/b494d34220200fbf.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/6wplxhb19mr-75fe3035936d4889">Sabasaliza</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/jamieculture">jamie culture</a>
                            </p>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div className="flex w-full flex-col gap-2">
                          <a aria-hidden="true" href="/albums/cktvomzraeq-9e8c0e560566b3cd" tabIndex={-1}>
                            <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-xl w-full"} style={{ color: "transparent" }} alt="" loading="lazy" width="300" height="300" decoding="async" sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 40vw" srcSet="/site-assets/0ee80599e191a64d.webp 256w" />
                          </a>
                          <div className="min-w-0">
                            <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/albums/cktvomzraeq-9e8c0e560566b3cd">Loverman</a>
                            <p className="truncate text-xs text-muted-foreground capitalize">
                              <a className="hover:text-foreground" href="/piusmayanja">pallaso</a>
                            </p>
                          </div>
                        </div>
                      </li>
                    </ul>
                    <button className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 h-8 gap-1.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 self-center rounded-full px-6"}>Load more</button>
                  </div>
                </div>
              </div>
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
      <div className={"fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 gap-4 rounded-xl \x62g-popover p-4 text-sm text-popover-foreground \x72ing-1 \x72ing-foreground/\x310 duration-100 \x6futline-none \x64ata-open:\x61nimate-in data-open:fade-in-0 data-open:zoom-in-95 \x64ata-closed:\x61nimate-out data-closed:fade-out-0 data-closed:zoom-out-95 sm:max-w-sm"} data-import-mobile-style={"0"} data-state={openMenu0 === "observed-0" ? "open" : ("open")} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot0.current = node; }} style={openMenu0 === "observed-0" ? { pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties : ({ pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1", display: "none" } as CSSProperties)} role="dialog" id="radix-_r_d4_" tabIndex={-1} aria-labelledby="radix-_r_d5_" aria-describedby="radix-_r_d6_" data-site-import-observed-popup="" data-site-import-responsive="1604">
        <div className="flex flex-col gap-2">
          <h2 className={"\x66ont-heading text-base leading-none font-medium"} id="radix-_r_d5_">Sign in to like songs</h2>
          <p className={"text-sm text-muted-foreground *:[\x61]:\x75nderline *:[\x61]:\x75nderline-offset-3 *:[\x61]:\x68over:\x74ext-foreground"} id="radix-_r_d6_">Songs you like are saved to your Favorites, so you can find them again on any device.</p>
        </div>
        <div className="flex flex-col gap-2">
          <a className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62g-primary-solid text-primary-foreground \x68over:\x62g-primary-solid/\x385 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} data-variant="default" href="/account/login?__rdr=%2Fdiscover">Sign in</a>
          <a className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} href="/account/register?__rdr=%2Fdiscover">Create an account</a>
        </div>
        <button className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-7 rounded-[min(var(--radius-md),12px)] \x69n-data-[\x73lot=\x62utton-group]:\x72ounded-lg absolute top-2 right-2"} style={{ borderColor: "rgb(192, 42, 254)", boxShadow: "rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.623184 0.194526 -0.210956 / 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0) 0px 0px 0px 0px", outlineWidth: "1px" } as CSSProperties} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(null); }} type="button">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
          <span className={"\x73r-only"}>Close</span>
        </button>
      </div>
      <div className={"fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] \x2dtranslate-x-1/\x32 \x2dtranslate-y-1/\x32 gap-4 rounded-xl \x62g-popover p-4 text-sm text-popover-foreground \x72ing-1 \x72ing-foreground/\x310 duration-100 \x6futline-none \x64ata-open:\x61nimate-in data-open:fade-in-0 data-open:zoom-in-95 \x64ata-closed:\x61nimate-out data-closed:fade-out-0 data-closed:zoom-out-95 sm:max-w-sm"} data-import-mobile-style={"1"} data-state={openMenu0 === "observed-2" ? "open" : ("open")} hidden={openMenu0 === "observed-2" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-2" ? { pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1" } as CSSProperties : ({ pointerEvents: "auto", transform: "translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotate(0deg)", filter: "blur(0px)", opacity: "1", display: "none" } as CSSProperties)} role="dialog" id="radix-_r_d7_" tabIndex={-1} aria-labelledby="radix-_r_d8_" aria-describedby="radix-_r_d9_" data-site-import-observed-popup="" data-site-import-responsive="1616">
        <div className="flex flex-col gap-2">
          <h2 className={"\x66ont-heading text-base leading-none font-medium"} id="radix-_r_d8_">Sign in to like songs</h2>
          <p className={"text-sm text-muted-foreground *:[\x61]:\x75nderline *:[\x61]:\x75nderline-offset-3 *:[\x61]:\x68over:\x74ext-foreground"} id="radix-_r_d9_">Songs you like are saved to your Favorites, so you can find them again on any device.</p>
        </div>
        <div className="flex flex-col gap-2">
          <a className={"inline-flex shrink-0 items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62g-primary-solid text-primary-foreground \x68over:\x62g-primary-solid/\x385 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} data-variant="default" href="/account/login?__rdr=%2Fdiscover">Sign in</a>
          <a className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 gap-1.5 px-2.5 \x68as-data-[\x69con=\x69nline-end]:\x70r-2 \x68as-data-[\x69con=\x69nline-start]:\x70l-2 h-12 w-full rounded-full"} href="/account/register?__rdr=%2Fdiscover">Create an account</a>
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
              <a className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-foreground text-foreground" aria-current="page" href="/discover">Discover</a>
            </li>
            <li>
              <a className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground" href="/top10">Top 10</a>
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
          <a className={"inline-flex shrink-0 items-center justify-center \x62order bg-clip-padding font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 \x62order-border \x62g-background \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x62order-input \x64ark:\x62g-input/\x330 \x64ark:\x68over:\x62g-input/\x350 h-7 gap-1 px-2.5 text-[0.8rem] \x69n-data-[\x73lot=\x62utton-group]:\x72ounded-lg \x68as-data-[\x69con=\x69nline-end]:\x70r-1.\x35 \x68as-data-[\x69con=\x69nline-start]:\x70l-1.\x35 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-3.\x35 rounded-full"} href="/account/login?__rdr=%2Fdiscover">Sign in</a>
        </div>
      </div>
    </header>
  );
}

function ImportedAsideNewEntries() {
  return (
    <aside className="flex flex-col gap-10">
      <section className="px-2" aria-labelledby="new-entries">
        <h2 className="px-2 pb-2 text-lg font-bold" id="new-entries">New entries</h2>
        <ol className="flex flex-col" aria-label="New entries">
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Call Me What You Want">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/a8c31765ae14411f.jpg 32w, /site-assets/a8c31765ae14411f.jpg 48w, /site-assets/a8c31765ae14411f.jpg 64w, /site-assets/a8c31765ae14411f.jpg 96w" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/7nstv68hrib-d71447c270287f81">Call Me What You Want</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/diplocksegawa">diplock segawa</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:14</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Call Me What You Want" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Call Me What You Want" type="button" id="radix-_R_ocpbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Wotabade">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/96b229054439bc41.jpg 32w, /site-assets/96b229054439bc41.jpg 48w, /site-assets/96b229054439bc41.jpg 64w, /site-assets/96b229054439bc41.jpg 96w" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/n0i5xqr4s56-0352a5feee308a8b">Wotabade</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/lydiajazmine">lydia jazmine</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:01</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Wotabade" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Wotabade" type="button" id="radix-_R_okpbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Wenyewe">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/bb508ad61a178383.jpg 32w, /site-assets/bb508ad61a178383.jpg 48w, /site-assets/bb508ad61a178383.jpg 64w, /site-assets/bb508ad61a178383.jpg 96w" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/0rlwc1pbuo5-fc6c458f5cd93cf2">Wenyewe</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kennethmugabi">kenneth mugabi</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:47</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Wenyewe" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Wenyewe" type="button" id="radix-_R_ospbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Ti Pi Anyim Group">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/917b83398d69d30b.jpg 32w, /site-assets/917b83398d69d30b.jpg 48w, /site-assets/917b83398d69d30b.jpg 64w, /site-assets/917b83398d69d30b.jpg 96w" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/pbyoivzete3-f451048c516e9696">Ti Pi Anyim Group</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/abungajimmy">abunga jimmy</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>6:17</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Ti Pi Anyim Group" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Ti Pi Anyim Group" type="button" id="radix-_R_p4pbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play 2Pyera">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/ea4ace399f7b9aab.jpg 32w, /site-assets/ea4ace399f7b9aab.jpg 48w, /site-assets/ea4ace399f7b9aab.jpg 64w, /site-assets/ea4ace399f7b9aab.jpg 96w" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/tuqdtfcbub1-bfdf5d11292d0722">2Pyera</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/candanoedward">bisman acholi den ming</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:41</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like 2Pyera" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for 2Pyera" type="button" id="radix-_R_pcpbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Enseera">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/9717ca0af685022d.png 32w, /site-assets/9717ca0af685022d.png 48w, /site-assets/9717ca0af685022d.png 64w, /site-assets/9717ca0af685022d.png 96w" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/tesofgxvc5f-fd02dc403a99642c">Enseera</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/swaggadoctor">swagga doctor</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:56</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Enseera" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Enseera" type="button" id="radix-_R_pkpbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Bikyuka">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/f7b9b2f8ef3877c3.png 32w, /site-assets/f7b9b2f8ef3877c3.png 48w, /site-assets/f7b9b2f8ef3877c3.png 64w, /site-assets/f7b9b2f8ef3877c3.png 96w" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/kvpzpdkzoxd-be18c3c433a3e449">Bikyuka</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/skypa">skypa</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>3:33</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Bikyuka" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Bikyuka" type="button" id="radix-_R_pspbsnl5tbb_" aria-haspopup="menu">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button></ImportedSongMenu>
          </li>
          <li className={"group flex items-center gap-3 rounded-lg px-2 py-2 transition-colors \x68over:\x62g-accent/\x360"}>
            <button className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-md" type="button" aria-label="Play Mpa Love">
              <img className={"aspect-square shrink-0 \x62g-muted object-cover rounded-md size-12"} style={{ color: "transparent" }} alt="" loading="lazy" width="48" height="48" decoding="async" sizes="48px" srcSet="/site-assets/591c160d25fcf018.jpg 32w, /site-assets/591c160d25fcf018.jpg 48w, /site-assets/591c160d25fcf018.jpg 64w, /site-assets/591c160d25fcf018.jpg 96w" />
              <span className={"absolute inset-0 flex items-center justify-center \x62g-black/\x350 opacity-0 transition-opacity \x67roup-hover:\x6fpacity-100 focus-visible:opacity-100"} aria-hidden="true">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
                </svg>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <a className={"block truncate text-sm font-semibold capitalize \x68over:\x75nderline"} href="/songs/rwcffmjws8l-c87144bfb41dfd2f">Mpa Love</a>
              <a className="block truncate text-xs text-muted-foreground capitalize hover:text-foreground" href="/kilibahonya">kilibah onya</a>
            </div>
            <span className={"hidden text-xs text-muted-foreground tabular-nums \x73m:\x62lock"}>2:32</span>
            <button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} type="button" aria-label="Like Mpa Love" aria-haspopup="dialog">
              <svg className="transition-transform" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
              </svg>
            </button>
            <ImportedSongMenu><button className={"inline-flex items-center justify-center \x62order \x62order-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all \x6futline-none select-none \x66ocus-visible:\x62order-ring \x66ocus-visible:\x72ing-3 \x66ocus-visible:\x72ing-ring/\x350 \x61ctive:\x6eot-aria-[\x68aspopup]:\x74ranslate-y-px \x64isabled:\x70ointer-events-none disabled:opacity-50 \x61ria-invalid:\x62order-destructive \x61ria-invalid:\x72ing-3 \x61ria-invalid:\x72ing-destructive/\x320 \x64ark:\x61ria-invalid:\x62order-destructive/\x350 \x64ark:\x61ria-invalid:\x72ing-destructive/\x340 [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73hrink-0 [&\x5fsvg:\x6eot([\x63lass*='\x73ize-'])]:\x73ize-4 \x68over:\x62g-muted hover:text-foreground \x61ria-expanded:\x62g-muted \x61ria-expanded:\x74ext-foreground \x64ark:\x68over:\x62g-muted/\x350 size-10 shrink-0 rounded-full text-muted-foreground"} aria-label="More options for Mpa Love" type="button" id="radix-_R_q4pbsnl5tbb_" aria-haspopup="menu">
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
                <img className={"object-cover transition-transform \x67roup-hover:\x73cale-105"} style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="" loading="lazy" decoding="async" sizes="80px" srcSet="/site-assets/f12c1f4e11fbf725.jpg 32w, /site-assets/f12c1f4e11fbf725.jpg 48w, /site-assets/f12c1f4e11fbf725.jpg 64w, /site-assets/f12c1f4e11fbf725.jpg 96w" />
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
                <img className={"object-cover transition-transform \x67roup-hover:\x73cale-105"} style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="" loading="lazy" decoding="async" sizes="80px" srcSet="/site-assets/dace9cb6e5da6e1e.jpg 32w, /site-assets/dace9cb6e5da6e1e.jpg 48w, /site-assets/dace9cb6e5da6e1e.jpg 64w, /site-assets/dace9cb6e5da6e1e.jpg 96w" />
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
                <img className={"object-cover transition-transform \x67roup-hover:\x73cale-105"} style={{ position: "absolute", height: "100%", width: "100%", inset: "0px", color: "transparent" }} alt="" loading="lazy" decoding="async" sizes="80px" srcSet="/site-assets/d03ce96ffa83280c.jpg 32w, /site-assets/d03ce96ffa83280c.jpg 48w, /site-assets/d03ce96ffa83280c.jpg 64w, /site-assets/d03ce96ffa83280c.jpg 96w" />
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
          <a className="flex h-full flex-col items-center justify-center gap-0.5 text-[0.6875rem] font-medium transition-colors text-foreground" aria-current="page" href="/discover"><svg className="size-5 text-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /></svg>Discover</a>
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
