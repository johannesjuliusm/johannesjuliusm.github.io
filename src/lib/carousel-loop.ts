// Two buffer cycles on either side leave room for fast swipes and wide screens.
export const BUFFER_CYCLES = 2;
export const CYCLE_COUNT = BUFFER_CYCLES * 2 + 1;

export function logicalIndex(physical: number, count: number): number {
  return ((physical % count) + count) % count;
}
export function centerIndex(physical: number, count: number): number {
  return BUFFER_CYCLES * count + logicalIndex(physical, count);
}
export function nearestCopy(index: number, near: number, count: number): number {
  const logical = logicalIndex(index, count);
  const copies = Array.from({ length: CYCLE_COUNT }, (_, cycle) => logical + count * cycle);
  return copies.reduce((best, candidate) =>
    Math.abs(candidate - near) < Math.abs(best - near) ? candidate : best);
}
