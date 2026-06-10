import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface PedestalProps {
  position?: [number, number, number]
  glowColor: string
}

export default function Pedestal({ position = [0, 0, 0], glowColor }: PedestalProps) {
  const ringRef = useRef<THREE.Mesh>(null)
  const innerRingRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (ringRef.current) {
      const material = ringRef.current.material as THREE.MeshStandardMaterial
      material.emissiveIntensity = 2 + Math.sin(state.clock.elapsedTime * 2) * 0.5
    }
    if (innerRingRef.current) {
      const material = innerRingRef.current.material as THREE.MeshStandardMaterial
      material.emissiveIntensity = 1 + Math.sin(state.clock.elapsedTime * 3 + 1) * 0.3
    }
  })

  return (
    <group position={position}>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.55, 0.75, 0.3, 32]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
      </mesh>

      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.5, 0.55, 0.04, 32]} />
        <meshStandardMaterial color="#333333" metalness={0.7} roughness={0.3} />
      </mesh>

      <mesh ref={ringRef} position={[0, 0.32, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.025, 16, 64]} />
        <meshStandardMaterial
          color={glowColor}
          emissive={glowColor}
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>

      <mesh ref={innerRingRef} position={[0, 0.31, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.35, 0.015, 16, 64]} />
        <meshStandardMaterial
          color={glowColor}
          emissive={glowColor}
          emissiveIntensity={1}
          toneMapped={false}
          transparent
          opacity={0.6}
        />
      </mesh>

      <pointLight color={glowColor} intensity={1.5} distance={5} position={[0, 0.5, 0]} decay={2} />
    </group>
  )
}
