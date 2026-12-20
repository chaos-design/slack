import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { type UseInViewOptions, useInView } from "./use-in-view";

type MockObserver = {
  observe: ReturnType<typeof vi.fn>;
  disconnect: ReturnType<typeof vi.fn>;
  callback: ((entries: Array<{ isIntersecting: boolean }>) => void) | null;
};

function createObserverMock() {
  const instances: MockObserver[] = [];

  function observerImpl(
    callback: (entries: Array<{ isIntersecting: boolean }>) => void,
    _options?: unknown,
  ) {
    const instance: MockObserver = {
      observe: vi.fn(),
      disconnect: vi.fn(),
      callback: callback,
    };
    instance.observe.mockImplementation(() => undefined);
    instance.disconnect.mockImplementation(() => {
      instance.callback = null;
    });
    instances.push(instance);
    return instance;
  }

  const ObserverFn = vi.fn(observerImpl);
  const Observer = ObserverFn as unknown as typeof IntersectionObserver;
  return { Observer, ObserverFn, instances };
}

function emit(instances: MockObserver[], intersecting: boolean) {
  for (const instance of instances) {
    if (instance.callback) instance.callback([{ isIntersecting: intersecting }]);
  }
}

function Probe({ options }: { options?: UseInViewOptions }) {
  const { ref, inView } = useInView<HTMLDivElement>(options);
  return <div ref={ref} data-inview={inView ? "yes" : "no"} />;
}

function stateOf(container: HTMLElement) {
  return (container.firstElementChild as HTMLElement).dataset.inview;
}

describe("useInView", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("reports visible immediately when IntersectionObserver is unavailable", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const { container } = render(<Probe />);

    expect(stateOf(container)).toBe("yes");
  });

  it("starts hidden and turns visible on intersection (once mode)", () => {
    const { Observer, instances } = createObserverMock();
    vi.stubGlobal("IntersectionObserver", Observer);

    const { container, unmount } = render(<Probe />);
    expect(stateOf(container)).toBe("no");

    act(() => emit(instances, true));
    expect(stateOf(container)).toBe("yes");
    expect(instances[0].disconnect).toHaveBeenCalledTimes(1);

    unmount();
    expect(instances[0].disconnect).toHaveBeenCalledTimes(2);
  });

  it("without once, leaves the viewport and reports hidden again", () => {
    const { Observer, instances } = createObserverMock();
    vi.stubGlobal("IntersectionObserver", Observer);

    const { container } = render(<Probe options={{ once: false }} />);

    act(() => emit(instances, true));
    expect(stateOf(container)).toBe("yes");
    expect(instances[0].disconnect).not.toHaveBeenCalled();

    act(() => emit(instances, false));
    expect(stateOf(container)).toBe("no");
  });

  it("passes threshold and rootMargin to the observer", () => {
    const { Observer, ObserverFn } = createObserverMock();
    vi.stubGlobal("IntersectionObserver", Observer);

    render(<Probe options={{ threshold: 0.6, rootMargin: "40px" }} />);

    const [callback, options] = ObserverFn.mock.calls[0] as unknown as [
      (entries: Array<{ isIntersecting: boolean }>) => void,
      { threshold?: number; rootMargin?: string },
    ];
    expect(callback).toBeTypeOf("function");
    expect(options).toEqual({ threshold: 0.6, rootMargin: "40px" });
  });
});
