import { CuboidCollider } from '@react-three/rapier'
import { MARBLE } from '../config'
import {
  interiorBodyRadius,
  interiorFloorY,
  interiorNeckRadius,
  jarShoulderY,
  jarTopY,
} from '../lib/jarGeometry'

const WALL_SEGMENTS = 36
const WALL_THICKNESS = 0.1
const FLOOR_THICKNESS = 0.08

/** Approximates a cylindrical wall with overlapping slabs so marbles can't slip through. */
function WallRing({
  radius,
  bottomY,
  topY,
}: {
  radius: number
  bottomY: number
  topY: number
}) {
  const height = topY - bottomY
  const centerY = bottomY + height / 2
  const arcWidth = (2 * Math.PI * radius) / WALL_SEGMENTS + WALL_THICKNESS

  return (
    <>
      {Array.from({ length: WALL_SEGMENTS }, (_, i) => {
        const angle = (i / WALL_SEGMENTS) * Math.PI * 2
        return (
          <CuboidCollider
            key={`${radius}-${i}`}
            position={[Math.cos(angle) * radius, centerY, Math.sin(angle) * radius]}
            rotation={[0, -angle, 0]}
            args={[arcWidth / 2, height / 2, WALL_THICKNESS / 2]}
            friction={0.5}
            restitution={0.08}
          />
        )
      })}
    </>
  )
}

export function JarColliders() {
  return (
    <group>
      <CuboidCollider
        args={[interiorBodyRadius, FLOOR_THICKNESS / 2, interiorBodyRadius]}
        position={[0, interiorFloorY - FLOOR_THICKNESS / 2, 0]}
        friction={0.8}
        restitution={0.08}
      />
      <WallRing
        radius={interiorBodyRadius - WALL_THICKNESS / 2}
        bottomY={interiorFloorY}
        topY={jarShoulderY}
      />
      <WallRing
        radius={interiorNeckRadius - WALL_THICKNESS / 2}
        bottomY={jarShoulderY}
        topY={jarTopY + MARBLE.radius * 3}
      />
    </group>
  )
}
