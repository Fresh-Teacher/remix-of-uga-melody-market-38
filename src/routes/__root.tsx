import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Outlet, createRootRouteWithContext, HeadContent, Scripts } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import appCss from '../styles.css?url';
import { MusicPlayerProvider, GlobalMusicPlayer } from '@/components/music/MusicPlayerProvider';
import { AppShell } from '@/components/music/AppShell';
import { CatalogError, MissingMusic } from '@/components/music/CatalogUI';
import logoAsset from '@/assets/brand-logo.png.asset.json';
export const Route=createRootRouteWithContext<{queryClient:QueryClient}>()({
 head:()=>({meta:[{charSet:'utf-8'},{name:'viewport',content:'width=device-width, initial-scale=1'},{property:'og:site_name',content:'Binyanyanyanya'}],links:[{rel:'stylesheet',href:appCss},{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap'},{rel:'icon',type:'image/png',href:logoAsset.url}]}),
 shellComponent:RootShell,component:RootComponent,errorComponent:CatalogError,notFoundComponent:MissingMusic
});
function RootShell({children}:{children:ReactNode}){return <html lang="en"><head><HeadContent/></head><body>{children}<Scripts/></body></html>;}
function RootComponent(){const {queryClient}=Route.useRouteContext();return <QueryClientProvider client={queryClient}><MusicPlayerProvider><AppShell><Outlet/></AppShell><GlobalMusicPlayer/></MusicPlayerProvider></QueryClientProvider>;}
