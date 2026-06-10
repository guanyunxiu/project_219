import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Lighting() {
  const centerLightRef = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    if (centerLightRef.current) {
      centerLightRef.current.intensity = 2 + Math.sin(state.clock.elapsedTime * 0.8) * 0.3
    }
  })

  return (
    <>
      <ambientLight intensity={0.12} color="#FFE4C4" />

      <directionalLight
        position={[10, 15, 10]}
        intensity={0.4}
        color="#FFF8E7"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <hemisphereLight
        color="#1a1a2e"
        groundColor="#0a0a0a"
        intensity={0.15}
      />

      <pointLight
        ref={centerLightRef}
        position={[0, 7, 0]}
        color="#FFD700"
        intensity={2}
        distance={25}
        decay={2}
      />

      <spotLight
        position={[0, 7.5, -12]}
        color="#FF8C42"
        intensity={3}
        angle={0.45}
        penumbra={0.6}
        target-position={[0, 0, -12]}
        castShadow
        distance={20}
      />

      <spotLight
        position={[12, 7.5, 0]}
        color="#FFD700"
        intensity={3}
        angle={0.45}
        penumbra={0.6}
        target-position={[12, 0, 0]}
        castShadow
        distance={20}
      />

      <spotLight
        position={[0, 7.5, 12]}
        color="#7CFC00"
        intensity={3}
        angle={0.45}
        penumbra={0.6}
        target-position={[0, 0, 12]}
        castShadow
        distance={20}
      />

      <spotLight
        position={[-12, 7.5, 0]}
        color="#00BFFF"
        intensity={3}
        angle={0.45}
        penumbra={0.6}
        target-position={[-12, 0, 0]}
        castShadow
        distance={20}
      />
    </>
  )
}
