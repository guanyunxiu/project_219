import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 300

export default function Particles() {
  const meshRef = useRef<THREE.Points>(null)

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3)
    const spd = new Float32Array(PARTICLE_COUNT)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 38
      pos[i * 3 + 1] = Math.random() * 7.5
      pos[i * 3 + 2] = (Math.random() - 0.5) * 38
      spd[i] = 0.002 + Math.random() * 0.005
    }
    return { positions: pos, speeds: spd }
  }, [])

  useFrame(() => {
    if (!meshRef.current) return
    const posArr = meshRef.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      posArr[i * 3 + 1] += speeds[i]
      posArr[i * 3] += Math.sin(posArr[i * 3 + 1] * 0.5 + i) * 0.001
      if (posArr[i * 3 + 1] > 7.5) {
        posArr[i * 3 + 1] = 0
        posArr[i * 3] = (Math.random() - 0.5) * 38
        posArr[i * 3 + 2] = (Math.random() - 0.5) * 38
      }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#FFE4B5"
        size={0.03}
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}
