// Which slide is closest to the current scroll position (pure, so it can be tested).
export function nearestSlideIndex(scrollLeft, step, count) {
  if (!step || count <= 0) return 0;
  return Math.min(count - 1, Math.max(0, Math.round(scrollLeft / step)));
}
