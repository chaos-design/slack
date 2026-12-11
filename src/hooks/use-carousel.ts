import { useCallback, useEffect, useState } from "react";

export type UseCarouselOptions = {
  count: number;
  intervalMs?: number;
  enabled?: boolean;
};

export type CarouselState = {
  index: number;
  count: number;
  /** Changes on every index change or manual move; key CSS progress fills to it. */
  progressKey: string;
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
 * - `next` / `prev` / `goTo` wrap around. Manual moves reset the
 *   countdown, so the deck waits one full interval before advancing
 *   again; `progressKey` restarts the CSS progress fill in step.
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
  // Bumped on every manual move to restart the auto-advance countdown.
  const [restart, setRestart] = useState(0);

  const next = useCallback(() => {
    setIndex((current) => clampIndex(current + 1, count));
    setRestart((key) => key + 1);
  }, [count]);

  const prev = useCallback(() => {
    setIndex((current) => clampIndex(current - 1, count));
    setRestart((key) => key + 1);
  }, [count]);

  const goTo = useCallback(
    (target: number) => {
      setIndex(clampIndex(target, count));
      setRestart((key) => key + 1);
    },
    [count],
  );

  const pause = useCallback(() => setPaused(true), []);
  const resume = useCallback(() => setPaused(false), []);

  // Keep the index valid when the item count shrinks.
  useEffect(() => {
    setIndex((current) => clampIndex(current, count));
  }, [count]);

  // `restart` is not an effect input — it is a re-run token bumped by
  // manual navigation to reset the auto-advance countdown.
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional restart token
  useEffect(() => {
    if (!enabled || count <= 1 || paused || intervalMs <= 0) return;
    // A persistent interval advances the deck every `intervalMs`. The
    // functional update always steps from the current index, and `restart`
    // resets the countdown after every manual move so the CSS progress
    // fill (keyed to `progressKey`) and the next auto-advance stay in
    // step.
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [enabled, count, paused, intervalMs, restart]);

  return {
    index: clampIndex(index, count),
    count,
    progressKey: `${index}:${restart}`,
    next,
    prev,
    goTo,
    pause,
    resume,
  };
}
