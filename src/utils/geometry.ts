export interface Point {
  x: number;
  y: number;
}

const round = (value: number): number => Math.round(value * 10) / 10;

export function polylinePath(points: readonly Point[]): string {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"}${round(point.x)} ${round(point.y)}`)
    .join(" ");
}

/** Curva cerrada Catmull-Rom convertida a Bézier cúbicas. */
export function closedSmoothPath(points: readonly Point[], tension = 0.5): string {
  const count = points.length;
  if (count < 3) return polylinePath(points);

  const at = (index: number): Point => points[(index + count) % count];
  const factor = tension / 3;
  let path = `M${round(points[0].x)} ${round(points[0].y)}`;

  for (let index = 0; index < count; index++) {
    const p0 = at(index - 1);
    const p1 = at(index);
    const p2 = at(index + 1);
    const p3 = at(index + 2);
    const c1x = p1.x + (p2.x - p0.x) * factor;
    const c1y = p1.y + (p2.y - p0.y) * factor;
    const c2x = p2.x - (p3.x - p1.x) * factor;
    const c2y = p2.y - (p3.y - p1.y) * factor;
    path += ` C${round(c1x)} ${round(c1y)} ${round(c2x)} ${round(c2y)} ${round(p2.x)} ${round(p2.y)}`;
  }

  return `${path}Z`;
}
