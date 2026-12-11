/**
 * Split items into consecutive pages of at most `size` items.
 * Returns an empty list for empty input; a single page when `size` is not
 * positive so callers never lose items.
 */
export function chunk<T>(items: readonly T[], size: number): T[][] {
  if (items.length === 0) return [];
  if (size <= 0) return [items.slice()];

  const pages: T[][] = [];
  for (let start = 0; start < items.length; start += size) {
    pages.push(items.slice(start, start + size));
  }
  return pages;
}
