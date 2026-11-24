export const ELLIPSIS = "ellipsis" as const;
type PageItem = number | typeof ELLIPSIS;

/**
 * Páginas a mostrar: siempre primera y última, la actual con `siblingCount` vecinas a cada lado,
 * y "…" donde se omiten páginas. Mantiene un número fijo de huecos para que no "salte" al navegar.
 */
export function getPageRange(page: number, pageCount: number, siblingCount = 1): PageItem[] {
  const slots = siblingCount * 2 + 5; // vecinas + actual + primera + última + 2 elipsis
  const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

  if (pageCount <= slots) return range(1, pageCount);

  const left = Math.max(page - siblingCount, 1);
  const right = Math.min(page + siblingCount, pageCount);
  const showLeftEllipsis = left > 3;
  const showRightEllipsis = right < pageCount - 2;
  const edgeCount = siblingCount * 2 + 3;

  if (!showLeftEllipsis && showRightEllipsis) {
    return [...range(1, edgeCount), ELLIPSIS, pageCount];
  }
  if (showLeftEllipsis && !showRightEllipsis) {
    return [1, ELLIPSIS, ...range(pageCount - edgeCount + 1, pageCount)];
  }
  return [1, ELLIPSIS, ...range(left, right), ELLIPSIS, pageCount];
}
