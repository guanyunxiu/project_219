import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

export default function BeatFlash() {
  const meshRef = useRef<THREE.Mesh>(null)
  const matRef = useRef<THREE.MeshBasicMaterial>(null)
  const intensityRef = useRef(0)

  useFrame(() => {
    const beat = useAudioStore.getState().beat
    if (beat) {
      intensityRef.current = 1
    }

    if (matRef.current) {
      intensityRef.current *= 0.88
      matRef.current.opacity = intensityRef.current * 0.35
      const hue = useAudioStore.getState().dominantFrequency
      matRef.current.color.setHSL(hue, 0.6, 0.8)
    }

    if (meshRef.current) {
      meshRef.current.position.z = -0.5
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 5, -0.5]} renderOrder={999}>
      <planeGeometry args={[120, 120]} />
      <meshBasicMaterial
        ref={matRef}
        transparent
        opacity={0}
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
        color="#ffffff"
      />
    </mesh>
  )
}
