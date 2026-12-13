import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useCarousel } from "./use-carousel";

describe("useCarousel", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("starts at index 0", () => {
    const { result } = renderHook(() => useCarousel({ count: 4 }));
    expect(result.current.index).toBe(0);
    expect(result.current.count).toBe(4);
  });

  it("advances automatically on the interval", () => {
    const { result } = renderHook(() => useCarousel({ count: 4, intervalMs: 5000 }));

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(result.current.index).toBe(1);

    act(() => {
      vi.advanceTimersByTime(10000);
    });
    expect(result.current.index).toBe(3);

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(result.current.index).toBe(0);
  });

  it("does not schedule a timer for a single item", () => {
    const { result } = renderHook(() => useCarousel({ count: 1, intervalMs: 1000 }));

    act(() => {
      vi.advanceTimersByTime(6000);
    });

    expect(result.current.index).toBe(0);
  });

  it("does not advance while disabled", () => {
    const { result } = renderHook(() =>
      useCarousel({ count: 4, intervalMs: 1000, enabled: false }),
    );

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(result.current.index).toBe(0);
  });

  it("wraps prev backwards across zero", () => {
    const { result } = renderHook(() => useCarousel({ count: 3 }));

    act(() => result.current.prev());

    expect(result.current.index).toBe(2);
  });

  it("wraps next forwards across the end", () => {
    const { result } = renderHook(() => useCarousel({ count: 3 }));

    act(() => result.current.next());
    expect(result.current.index).toBe(1);
    act(() => result.current.next());
    act(() => result.current.next());
    expect(result.current.index).toBe(0);
  });

  it("keeps auto-advancing after manual navigation", () => {
    const { result } = renderHook(() => useCarousel({ count: 4, intervalMs: 1000 }));

    act(() => result.current.goTo(2));
    expect(result.current.index).toBe(2);

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.index).toBe(3);

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(result.current.index).toBe(1);
  });

  it("resets the auto-advance countdown after a manual move", () => {
    const { result } = renderHook(() => useCarousel({ count: 4, intervalMs: 5000 }));

    act(() => {
      vi.advanceTimersByTime(4000);
    });
    act(() => result.current.next());
    expect(result.current.index).toBe(1);

    // Only the remainder of the old interval elapses → no jump.
    act(() => {
      vi.advanceTimersByTime(4999);
    });
    expect(result.current.index).toBe(1);

    // A full interval after the manual move → advance exactly then.
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current.index).toBe(2);
  });

  it("exposes a progress key that restarts on manual moves", () => {
    const { result } = renderHook(() => useCarousel({ count: 3, intervalMs: 5000 }));
    const first = result.current.progressKey;

    act(() => result.current.next());
    expect(result.current.progressKey).not.toBe(first);

    const afterNext = result.current.progressKey;
    act(() => result.current.goTo(1));
    // goTo the current page still restarts the progress fill.
    expect(result.current.progressKey).not.toBe(afterNext);
  });

  it("restarts the interval after every page change", () => {
    const { result } = renderHook(() => useCarousel({ count: 4, intervalMs: 1000 }));

    act(() => result.current.next());
    expect(result.current.index).toBe(1);

    // One full interval after the manual move → advance from the new page.
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current.index).toBe(2);
  });

  it("pauses transiently and resumes auto-advance", () => {
    const { result } = renderHook(() => useCarousel({ count: 4, intervalMs: 1000 }));

    act(() => result.current.pause());
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(result.current.index).toBe(0);

    act(() => result.current.resume());
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(result.current.index).toBe(1);
  });

  it("ignores out-of-range goTo targets", () => {
    const { result } = renderHook(() => useCarousel({ count: 3 }));

    act(() => result.current.goTo(9));
    expect(result.current.index).toBe(0);

    act(() => result.current.goTo(-1));
    expect(result.current.index).toBe(2);
  });

  it("survives an empty item list without crashing or advancing", () => {
    const { result } = renderHook(() => useCarousel({ count: 0, intervalMs: 1000 }));

    act(() => result.current.next());
    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(result.current.index).toBe(0);
  });

  it("keeps the index valid when the count shrinks", () => {
    const { result, rerender } = renderHook(({ count }) => useCarousel({ count }), {
      initialProps: { count: 5 },
    });

    act(() => result.current.goTo(4));
    expect(result.current.index).toBe(4);

    rerender({ count: 2 });
    expect(result.current.index).toBe(0);
  });
});
