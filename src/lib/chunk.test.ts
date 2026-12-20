import { describe, expect, it } from "vitest";

import { chunk } from "./chunk";

describe("chunk", () => {
  it("returns no pages for an empty list", () => {
    expect(chunk([], 3)).toEqual([]);
  });

  it("keeps every item in one page when the list is shorter than the size", () => {
    expect(chunk([1, 2], 3)).toEqual([[1, 2]]);
  });

  it("splits the list into consecutive pages of the given size", () => {
    expect(chunk([1, 2, 3, 4], 3)).toEqual([[1, 2, 3], [4]]);
    expect(chunk([1, 2, 3, 4, 5, 6], 3)).toEqual([
      [1, 2, 3],
      [4, 5, 6],
    ]);
  });

  it("does not lose items when the size is not positive", () => {
    expect(chunk([1, 2, 3], 0)).toEqual([[1, 2, 3]]);
    expect(chunk([1, 2, 3], -1)).toEqual([[1, 2, 3]]);
  });

  it("does not mutate the input", () => {
    const input = [1, 2, 3, 4];
    chunk(input, 3);
    expect(input).toEqual([1, 2, 3, 4]);
  });
});
