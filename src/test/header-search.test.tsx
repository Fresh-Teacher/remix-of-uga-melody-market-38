import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';

const { navigate } = vi.hoisted(() => ({ navigate: vi.fn() }));

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, to }: { children?: ReactNode; to?: string }) => <a href={to}>{children}</a>,
  useRouter: () => ({}),
  useNavigate: () => navigate,
  useLocation: (options?: { select?: (location: { pathname: string }) => string }) =>
    options?.select ? options.select({ pathname: '/' }) : { pathname: '/' },
}));

import { AppShell } from '@/components/music/AppShell';

afterEach(() => { cleanup(); vi.clearAllMocks(); });

const header = () => document.querySelector('.site-header')!;

describe('Top bar', () => {
  it('shows the site name in capital letters in the top bar', () => {
    render(<AppShell><div /></AppShell>);
    expect(within(header() as HTMLElement).getByText('BINYANYANYANYA')).toBeInTheDocument();
  });

  it('shows the tagline under the site name', () => {
    render(<AppShell><div /></AppShell>);
    const tagline = within(header() as HTMLElement).getByText('Tuliku, Kwetuli');
    const name = within(header() as HTMLElement).getByText('BINYANYANYANYA');
    expect(tagline).toBeInTheDocument();
    expect(tagline.compareDocumentPosition(name) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
  });

  it('takes the visitor home when the name or the tagline is clicked', () => {
    render(<AppShell><div /></AppShell>);
    const name = within(header() as HTMLElement).getByText('BINYANYANYANYA');
    const tagline = within(header() as HTMLElement).getByText('Tuliku, Kwetuli');
    expect(name.closest('a')).toHaveAttribute('href', '/');
    expect(tagline.closest('a')).toHaveAttribute('href', '/');
    expect(name.closest('a')).toBe(tagline.closest('a'));
  });

  it('shows the brand logo picture beside the site name', () => {
    render(<AppShell><div /></AppShell>);
    const logo = document.querySelector('img.brand-logo');
    expect(logo).not.toBeNull();
    expect(logo!.getAttribute('src')).toContain('binyanyanyanya-logo.png');
  });

  it('keeps the search box closed until its icon is clicked, then focuses typing', () => {
    render(<AppShell><div /></AppShell>);
    expect(screen.queryByLabelText('Search artists or songs')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Open search' }));
    const input = screen.getByLabelText('Search artists or songs');
    expect(document.activeElement).toBe(input);
  });

  it('sends typed text to the results page and closes the box', () => {
    render(<AppShell><div /></AppShell>);
    fireEvent.click(screen.getByRole('button', { name: 'Open search' }));
    const input = screen.getByLabelText('Search artists or songs');
    fireEvent.change(input, { target: { value: 'sheebah' } });
    fireEvent.submit(input.closest('form')!);
    expect(navigate).toHaveBeenCalledWith({ to: '/search', search: { q: 'sheebah', page: 1 } });
    expect(screen.queryByLabelText('Search artists or songs')).toBeNull();
  });

  it('closes the search box again with its close button', () => {
    render(<AppShell><div /></AppShell>);
    fireEvent.click(screen.getByRole('button', { name: 'Open search' }));
    fireEvent.click(screen.getByRole('button', { name: 'Close search' }));
    expect(screen.queryByLabelText('Search artists or songs')).toBeNull();
    expect(screen.getByRole('button', { name: 'Open search' })).toBeInTheDocument();
  });
});

describe('Side navigation', () => {
  it('submits its search and closes the drawer', () => {
    render(<AppShell><div /></AppShell>);
    fireEvent.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    const drawer = screen.getByRole('dialog');
    const input = within(drawer).getByLabelText('Search artists or songs');
    fireEvent.change(input, { target: { value: '  sheebah  ' } });
    fireEvent.submit(input.closest('form')!);
    expect(navigate).toHaveBeenCalledWith({ to: '/search', search: { q: 'sheebah', page: 1 } });
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
