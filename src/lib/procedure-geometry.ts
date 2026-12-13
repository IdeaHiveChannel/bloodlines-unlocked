import { svgPathProperties } from "svg-path-properties";

const paths = new Map<string, InstanceType<typeof svgPathProperties>>();
function measuredPath(d: string) {
  const cached = paths.get(d);
  if (cached) return cached;
  const path = new svgPathProperties(d);
  paths.set(d, path);
  return path;
}
export function clampUnit(value: number) {
  return Math.max(0, Math.min(1, value));
}
/** The shaft endpoint, device tip and travelling particles share the same measured path. */
export function pointOnPath(d: string, fraction: number) {
  const path = measuredPath(d);
  const distance = path.getTotalLength() * clampUnit(fraction);
  const point = path.getPointAtLength(distance);
  const tangent = path.getTangentAtLength(distance);
  return { ...point, angle: (Math.atan2(tangent.y, tangent.x) * 180) / Math.PI };
}
