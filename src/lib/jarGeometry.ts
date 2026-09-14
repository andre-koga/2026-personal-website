import { SplineCurve, Vector2 } from 'three'
import { JAR } from '../config'

const { bodyRadius, neckRadius, height, wall } = JAR

export const jarBottomY = -height / 2
export const jarTopY = height / 2
export const interiorFloorY = jarBottomY + wall

/** Where the body stops and the shoulder tapers toward the neck. */
export const jarShoulderY = jarBottomY + height * 0.72

/**
 * Silhouette of the outer wall as [radius, t] where t is 0 at the base and 1 at
 * the rim. A gentle belly, rounded shoulder, short neck and a flared lip.
 */
const SILHOUETTE: [number, number][] = [
  [bodyRadius * 0.94, 0.0],
  [bodyRadius * 1.0, 0.045],
  [bodyRadius * 1.02, 0.3],
  [bodyRadius * 1.0, 0.58],
  [bodyRadius * 0.95, 0.72],
  [bodyRadius * 0.78, 0.83],
  [neckRadius * 1.12, 0.9],
  [neckRadius * 1.0, 0.945],
  [neckRadius * 1.0, 0.985],
  [neckRadius * 1.09, 1.0],
]

const SAMPLES = 140

const outerWall = new SplineCurve(
  SILHOUETTE.map(([r, t]) => new Vector2(r, jarBottomY + t * height)),
).getPoints(SAMPLES)

/** Inner wall: the outer silhouette pushed inward along its own normal. */
const innerWall = outerWall.map((p, i) => {
  const prev = outerWall[Math.max(0, i - 1)]
  const next = outerWall[Math.min(outerWall.length - 1, i + 1)]
  const tx = next.x - prev.x
  const ty = next.y - prev.y
  const len = Math.hypot(tx, ty) || 1
  return new Vector2(p.x - (ty / len) * wall, p.y + (tx / len) * wall)
})

function narrowestBetween(lowY: number, highY: number): number {
  let min = Infinity
  for (const p of innerWall) {
    if (p.y >= lowY && p.y <= highY && p.x < min) min = p.x
  }
  return min
}

export const interiorBodyRadius = narrowestBetween(interiorFloorY, jarShoulderY)
export const interiorNeckRadius = narrowestBetween(
  jarBottomY + height * 0.93,
  jarTopY,
)

/**
 * Closed profile for LatheGeometry: exterior base, up the outside, over the rim,
 * back down the inside, across the interior floor. Winding order gives correct
 * outward normals on the shell and inward normals in the cavity.
 */
export function jarProfile(): Vector2[] {
  return [
    new Vector2(0, jarBottomY),
    ...outerWall,
    ...[...innerWall].reverse(),
    new Vector2(0, interiorFloorY),
  ]
}
