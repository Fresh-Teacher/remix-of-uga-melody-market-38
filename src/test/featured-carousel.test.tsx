import { act, renderHook, cleanup } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { FEATURED_INTERVAL, nextFeaturedSlide, useFeaturedCarousel } from '@/hooks/use-featured-carousel';

const mock = vi.hoisted(() => ({
  selected: 0,
  scrollTo: vi.fn(),
  handlers: new Map<string, () => void>(),
}));
vi.mock('embla-carousel-react', () => {
  const api = {
    selectedScrollSnap: () => mock.selected,
    scrollTo: mock.scrollTo,
    on: (name: string, callback: () => void) => { mock.handlers.set(name, callback); return api; },
    off: (name: string) => { mock.handlers.delete(name); return api; },
  };
  return { default: () => [vi.fn(), api] };
});

beforeEach(() => { vi.useFakeTimers(); mock.selected = 0; mock.scrollTo.mockClear(); });
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('Featured slideshow', () => {
  it('advances automatically after five seconds', () => {
    renderHook(() => useFeaturedCarousel(6));
    act(() => vi.advanceTimersByTime(FEATURED_INTERVAL - 1));
    expect(mock.scrollTo).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(mock.scrollTo).toHaveBeenCalledWith(1);
  });
  it('returns from the last of six songs to the first', () => {
    expect(nextFeaturedSlide(5, 6)).toBe(0);
    mock.selected = 5;
    renderHook(() => useFeaturedCarousel(6));
    act(() => vi.advanceTimersByTime(FEATURED_INTERVAL));
    expect(mock.scrollTo).toHaveBeenCalledWith(0);
  });
  it('pauses for interaction and resumes with a fresh interval', () => {
    const { result } = renderHook(() => useFeaturedCarousel(6));
    act(() => result.current.setHovered(true));
    act(() => vi.advanceTimersByTime(10000));
    expect(mock.scrollTo).not.toHaveBeenCalled();
    act(() => result.current.setHovered(false));
    act(() => vi.advanceTimersByTime(5000));
    expect(mock.scrollTo).toHaveBeenCalledWith(1);
  });
  it('allows manual navigation while focus pauses autoplay', () => {
    const { result } = renderHook(() => useFeaturedCarousel(6));
    act(() => result.current.setFocused(true));
    act(() => result.current.move(5));
    expect(mock.scrollTo).toHaveBeenCalledWith(5, false);
    mock.scrollTo.mockClear();
    act(() => vi.advanceTimersByTime(10000));
    expect(mock.scrollTo).not.toHaveBeenCalled();
  });
});