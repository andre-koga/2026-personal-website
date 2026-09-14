import { useFrame } from '@react-three/fiber'
import { useRapier, type RapierRigidBody } from '@react-three/rapier'
import { useEffect, useRef } from 'react'
import type { InstancedMesh } from 'three'
import { Object3D as ThreeObject3D } from 'three'
import { MARBLE } from '../config'
import { marbleColor } from '../lib/marbleColors'
import { interiorNeckRadius, jarTopY } from '../lib/jarGeometry'

type MarblesProps = {
  count: number
  droppingIndex: number | null
  onDropComplete: () => void
}

type MarbleEntry = {
  body: RapierRigidBody
  index: number
}

const dummy = new ThreeObject3D()
const tempColor = marbleColor(0)

function spawnDrop(index: number): [number, number, number] {
  const angle = (index * 1.618) % (Math.PI * 2)
  const r = (interiorNeckRadius - MARBLE.radius) * 0.4
  return [Math.cos(angle) * r, jarTopY + 1.4, Math.sin(angle) * r]
}

export function Marbles({ count, droppingIndex, onDropComplete }: MarblesProps) {
  const { rapier, world } = useRapier()
  const meshRef = useRef<InstancedMesh>(null)
  const marbles = useRef<MarbleEntry[]>([])
  const airborne = useRef<MarbleEntry | null>(null)
  const nextToDrop = useRef(0)
  const coloredUpTo = useRef(0)
  const introStarted = useRef(false)
  const sessionComplete = useRef(false)

  const createBody = (x: number, y: number, z: number): RapierRigidBody => {
    const desc = rapier.RigidBodyDesc.dynamic()
      .setTranslation(x, y, z)
      .setLinearDamping(0.5)
      .setAngularDamping(0.6)
      .setCanSleep(true)
    const body = world.createRigidBody(desc)
    const collider = rapier.ColliderDesc.ball(MARBLE.radius)
      .setRestitution(0.2)
      .setFriction(0.55)
      .setDensity(1.4)
    world.createCollider(collider, body)
    return body
  }

  const releaseDrop = (index: number) => {
    const [x, y, z] = spawnDrop(index)
    airborne.current = { body: createBody(x, y, z), index }
  }

  // Replay the intro on every load.
  useEffect(() => {
    if (count === 0 || introStarted.current) return
    introStarted.current = true
    releaseDrop(0)
    nextToDrop.current = 1
  }, [count, rapier, world])

  // Midnight tick after this session's intro has finished.
  useEffect(() => {
    if (!sessionComplete.current || droppingIndex === null || airborne.current) return
    if (marbles.current.some((m) => m.index === droppingIndex)) return
    releaseDrop(droppingIndex)
  }, [droppingIndex, rapier, world])

  useFrame(() => {
    const mesh = meshRef.current
    if (!mesh) return

    const entries = airborne.current
      ? [...marbles.current, airborne.current]
      : marbles.current

    if (entries.length === 0) return

    for (let i = 0; i < entries.length; i++) {
      const { body } = entries[i]
      const t = body.translation()
      const q = body.rotation()
      dummy.position.set(t.x, t.y, t.z)
      dummy.quaternion.set(q.x, q.y, q.z, q.w)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }

    mesh.count = entries.length
    mesh.instanceMatrix.needsUpdate = true

    if (coloredUpTo.current < entries.length) {
      for (let i = coloredUpTo.current; i < entries.length; i++) {
        mesh.setColorAt(i, marbleColor(entries[i].index, tempColor))
      }
      coloredUpTo.current = entries.length
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }

    const falling = airborne.current
    if (!falling) return

    const pos = falling.body.translation()

    // Once the marble clears the neck, release the next one from above.
    if (pos.y < jarTopY + 0.15) {
      marbles.current.push(falling)
      airborne.current = null

      if (!sessionComplete.current) {
        if (nextToDrop.current < count) {
          releaseDrop(nextToDrop.current)
          nextToDrop.current++
        } else {
          sessionComplete.current = true
          if (droppingIndex !== null) onDropComplete()
        }
      } else if (droppingIndex !== null && falling.index === droppingIndex) {
        onDropComplete()
      }
    }
  })

  useEffect(() => {
    return () => {
      for (const { body } of marbles.current) world.removeRigidBody(body)
      if (airborne.current) world.removeRigidBody(airborne.current.body)
      marbles.current = []
      airborne.current = null
      nextToDrop.current = 0
      coloredUpTo.current = 0
      introStarted.current = false
      sessionComplete.current = false
    }
  }, [world])

  if (count === 0) return null

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, Math.max(count, 1)]}
      frustumCulled={false}
    >
      <sphereGeometry args={[MARBLE.radius, MARBLE.segments, MARBLE.segments]} />
      <meshPhysicalMaterial
        roughness={0.07}
        metalness={0}
        clearcoat={1}
        clearcoatRoughness={0.05}
        iridescence={0.25}
        iridescenceIOR={1.35}
        envMapIntensity={1.5}
        sheen={0.3}
        sheenRoughness={0.4}
        sheenColor="#ffffff"
      />
    </instancedMesh>
  )
}
