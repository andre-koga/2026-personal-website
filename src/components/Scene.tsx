import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, OrbitControls } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import { ACESFilmicToneMapping } from 'three'
import { SCENE } from '../config'
import { Ground } from './Ground'
import { Jar } from './Jar'
import { JarColliders } from './JarColliders'
import { Marbles } from './Marbles'

type SceneProps = {
  count: number
  droppingIndex: number | null
  onDropComplete: () => void
}

/**
 * Lightformers instead of an HDRI preset: no CDN fetch, and the rectangular
 * softboxes give the glass long vertical highlights like a studio still life.
 */
function StudioEnvironment() {
  return (
    <Environment resolution={512} frames={1}>
      <color attach="background" args={['#1b1b24']} />
      <Lightformer
        form="rect"
        intensity={9}
        position={[0, 4, 3]}
        scale={[9, 4, 1]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={5}
        position={[-5, 1, 2]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[6, 8, 1]}
      />
      <Lightformer
        form="rect"
        intensity={4}
        position={[5, 1, 1]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[6, 8, 1]}
      />
      <Lightformer
        form="ring"
        intensity={3}
        position={[0, 2, -5]}
        scale={5}
        color="#b9d4ff"
      />
      <Lightformer
        form="rect"
        intensity={2}
        position={[0, -4, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[10, 10, 1]}
        color="#2a2a35"
      />
    </Environment>
  )
}

export function Scene({ count, droppingIndex, onDropComplete }: SceneProps) {
  return (
    <Canvas
      className="jar-canvas"
      camera={{ position: [0, 0.55, 5.4], fov: 36 }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
    >
      <color attach="background" args={[SCENE.background]} />
      <fog attach="fog" args={[SCENE.background, 9, 22]} />

      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 9, 4]} intensity={1.6} color="#fff6ea" />
      <spotLight
        position={[-4, 5, -4]}
        angle={0.6}
        penumbra={1}
        intensity={40}
        color="#9dc4ff"
      />

      <Ground />

      <Suspense fallback={null}>
        <StudioEnvironment />
        <Jar />
        <Physics gravity={[0, -9.81, 0]} interpolate>
          <JarColliders />
          <Marbles
            count={count}
            droppingIndex={droppingIndex}
            onDropComplete={onDropComplete}
          />
        </Physics>
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.6}
        minDistance={3.2}
        maxDistance={9}
        minPolarAngle={0.35}
        maxPolarAngle={Math.PI / 2}
        autoRotate
        autoRotateSpeed={0.35}
        target={[0, -0.1, 0]}
      />
    </Canvas>
  )
}
