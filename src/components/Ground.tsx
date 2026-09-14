import { ContactShadows, MeshReflectorMaterial } from '@react-three/drei'
import { jarBottomY } from '../lib/jarGeometry'

export function Ground() {
  return (
    <group position={[0, jarBottomY, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <MeshReflectorMaterial
          resolution={512}
          mirror={0.55}
          mixBlur={6}
          mixStrength={2.2}
          blur={[400, 100]}
          depthScale={1.1}
          minDepthThreshold={0.3}
          maxDepthThreshold={1.3}
          depthToBlurRatioBias={0.25}
          roughness={0.9}
          metalness={0.35}
          color="#0e0e14"
        />
      </mesh>
      <ContactShadows
        position={[0, 0.004, 0]}
        opacity={0.85}
        scale={7}
        blur={2.2}
        far={2.4}
        resolution={512}
        color="#000000"
      />
    </group>
  )
}
