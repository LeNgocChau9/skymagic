export function calcFreeFirePoints(placementPts: number, killPts: number): number {
  return Math.max(0, placementPts) + Math.max(0, killPts);
}
