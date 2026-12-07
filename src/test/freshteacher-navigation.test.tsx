import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, to, params }: { children?: ReactNode; to?: string; params?: { mixId?: string } }) => (
    <a href={params?.mixId && to ? to.replace('$mixId', params.mixId) : to}>{children}</a>
  ),
  useRouter: () => ({}),
  useNavigate: () => vi.fn(),
  useLocation: (options?: { select?: (location: { pathname: string }) => string }) =>
    options?.select ? options.select({ pathname: '/' }) : { pathname: '/' },
}));

import { AppShell } from '@/components/music/AppShell';

afterEach(() => { cleanup(); vi.clearAllMocks(); });

const openDrawer = () => {
  render(<AppShell><div /></AppShell>);
  fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
  return screen.getByRole('dialog');
};

describe("Fresh Teacher's Radio navigation", () => {
  it('lists the three Fresh Teacher categories under their own heading', () => {
    const drawer = openDrawer();
    expect(within(drawer).getByRole('heading', { name: /Fresh Teacher’s Radio/ })).toBeInTheDocument();
    const links = within(drawer).getAllByRole('link');
    const byName = (name: string) => links.find(link => link.textContent?.includes(name));
    expect(byName('School Music')?.getAttribute('href')).toBe('/mix/school-music');
    expect(byName('Binyanyanyanya')?.getAttribute('href')).toBe('/mix/binyanyanyanya');
    expect(byName('Fresh Teacher Mixes')?.getAttribute('href')).toBe('/mix/other-mixes');
  });

  it('keeps the original catalog categories beside the new ones', () => {
    const drawer = openDrawer();
    const links = within(drawer).getAllByRole('link');
    const byName = (name: string) => links.find(link => link.textContent?.includes(name));
    expect(byName('Kadongo Kamu')?.getAttribute('href')).toBe('/mix/kadongo-kamu');
    expect(byName('Lugaflow essentials')?.getAttribute('href')).toBe('/mix/lugaflow');
    expect(byName('School Music')?.getAttribute('href')).toBe('/mix/school-music');
  });
});
