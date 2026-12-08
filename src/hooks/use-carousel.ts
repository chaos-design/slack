import { useCallback, useEffect, useState } from "react";

export type UseCarouselOptions = {
  count: number;
  intervalMs?: number;
  enabled?: boolean;
};

export type CarouselState = {
  index: number;
  count: number;
  next: () => void;
  prev: () => void;
  goTo: (target: number) => void;
  pause: () => void;
  resume: () => void;
};

function clampIndex(target: number, count: number) {
  if (count <= 0) return 0;
  const wrapped = target % count;
  return wrapped < 0 ? wrapped + count : wrapped;
}

/**
 * Carousel position with a persistent auto-advance timer.
 *
 * - `next` / `prev` / `goTo` wrap around; the timer keeps running
 *   afterwards, so the deck always keeps rotating on schedule.
 * - `pause` / `resume` are transient (hover / focus) and only suspend
 *   the timer while active.
 * - The timer runs when `enabled`, `count > 1`, not paused, and the
 *   interval is positive.
 */
export function useCarousel({
  count,
  intervalMs = 5000,
  enabled = true,
}: UseCarouselOptions): CarouselState {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((current) => clampIndex(current + 1, count));
  }, [count]);

  const prev = useCallback(() => {
    setIndex((current) => clampIndex(current - 1, count));
  }, [count]);

  const goTo = useCallback(
    (target: number) => {
      setIndex(clampIndex(target, count));
    },
    [count],
  );

  const pause = useCallback(() => setPaused(true), []);
  const resume = useCallback(() => setPaused(false), []);

  // Keep the index valid when the item count shrinks.
  useEffect(() => {
    setIndex((current) => clampIndex(current, count));
  }, [count]);

  useEffect(() => {
    if (!enabled || count <= 1 || paused || intervalMs <= 0) return;
    // A persistent interval advances the deck every `intervalMs`. The
    // functional update always steps from the current index, so manual
    // navigation never desynchronizes the rotation; the CSS progress bar is
    // keyed to the index and restarts in step with each auto-advance.
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [enabled, count, paused, intervalMs]);

  return { index: clampIndex(index, count), count, next, prev, goTo, pause, resume };
}
