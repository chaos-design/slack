import { useCallback, useEffect, useState } from "react";

export type UseCarouselOptions = {
  count: number;
  intervalMs?: number;
  enabled?: boolean;
};

export type CarouselState = {
  index: number;
  count: number;
  autoAdvance: boolean;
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
 * Carousel position with optional auto-advance.
 *
 * - `next` / `prev` / `goTo` wrap around and stop the auto-advance loop.
 * - `pause` / `resume` are transient (hover / focus) and do not clear
 *   `autoAdvance`.
 * - The timer only runs when `enabled`, `count > 1`, auto-advance is on,
 *   and the carousel is not paused.
 */
export function useCarousel({
  count,
  intervalMs = 5000,
  enabled = true,
}: UseCarouselOptions): CarouselState {
  const [index, setIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setAutoAdvance(false);
    setIndex((current) => clampIndex(current + 1, count));
  }, [count]);

  const prev = useCallback(() => {
    setAutoAdvance(false);
    setIndex((current) => clampIndex(current - 1, count));
  }, [count]);

  const goTo = useCallback(
    (target: number) => {
      setAutoAdvance(false);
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
    if (!enabled || count <= 1 || !autoAdvance || paused || intervalMs <= 0) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [enabled, count, autoAdvance, paused, intervalMs]);

  return {
    index: clampIndex(index, count),
    count,
    autoAdvance,
    next,
    prev,
    goTo,
    pause,
    resume,
  };
}
