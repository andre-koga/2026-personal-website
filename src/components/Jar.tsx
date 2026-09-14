import { MeshTransmissionMaterial } from '@react-three/drei'
import { useMemo } from 'react'
import { LatheGeometry } from 'three'
import { jarProfile } from '../lib/jarGeometry'

export function Jar() {
  const geometry = useMemo(() => new LatheGeometry(jarProfile(), 128), [])

  return (
    <mesh geometry={geometry} renderOrder={10}>
      <MeshTransmissionMaterial
        transmission={1}
        thickness={0.35}
        roughness={0.03}
        ior={1.52}
        chromaticAberration={0.09}
        anisotropy={0.2}
        distortion={0.08}
        distortionScale={0.25}
        temporalDistortion={0}
        samples={6}
        resolution={512}
        clearcoat={1}
        clearcoatRoughness={0.02}
        attenuationColor="#9fc4d8"
        attenuationDistance={2.4}
        envMapIntensity={1.6}
        toneMapped
      />
    </mesh>
  )
}
