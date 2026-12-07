import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeToggle, BackToTop } from '@/components/music/ShellControls';

beforeEach(() => {
  localStorage.clear();
  document.documentElement.className = '';
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
  window.matchMedia = vi.fn().mockReturnValue({ matches: false });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('Shell controls', () => {
  it('applies dark mode on a first visit without saving a preference', () => {
    render(<ThemeToggle />);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.classList.contains('light')).toBe(false);
    expect(localStorage.getItem('ugatunes-theme')).toBeNull();
  });
  it('still applies the default and switches when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Disabled'); });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Disabled'); });
    render(<ThemeToggle />);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    fireEvent.click(screen.getByRole('button'));
    expect(document.documentElement.classList.contains('light')).toBe(true);
  });
  it('switches between light and dark and saves the device preference', () => {
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole('button'));
    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(localStorage.getItem('ugatunes-theme')).toBe('light');
    fireEvent.click(screen.getByRole('button'));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.classList.contains('light')).toBe(false);
    expect(localStorage.getItem('ugatunes-theme')).toBe('dark');
  });
  it('restores the saved theme after mounting', () => {
    localStorage.setItem('ugatunes-theme', 'light');
    render(<ThemeToggle />);
    expect(document.documentElement.classList.contains('light')).toBe(true);
    fireEvent.click(screen.getByRole('button'));
    expect(localStorage.getItem('ugatunes-theme')).toBe('dark');
  });
  it('offers scrolling back to the top only after scrolling down', () => {
    const scroll = vi.spyOn(window, 'scrollTo');
    render(<BackToTop />);
    expect(screen.queryByRole('button')).toBeNull();
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 600 });
    act(() => window.dispatchEvent(new Event('scroll')));
    fireEvent.click(screen.getByRole('button'));
    expect(scroll).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
    act(() => window.dispatchEvent(new Event('scroll')));
    expect(screen.queryByRole('button')).toBeNull();
  });
  it('shows the back-to-top button on tomato with an animated upward arrow', () => {
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 600 });
    render(<BackToTop />);
    const button = screen.getByRole('button');
    expect(button.className).toContain('bg-primary');
    expect(button.querySelector('svg')?.className.baseVal).toContain('back-to-top-arrow');
  });
  it('returns to the top without animation for reduced motion', () => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: true });
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 600 });
    const scroll = vi.spyOn(window, 'scrollTo');
    render(<BackToTop />);
    fireEvent.click(screen.getByRole('button'));
    expect(scroll).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
  });
});