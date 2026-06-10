import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

type BandType = 'bass' | 'mid' | 'treble'

interface FloatingObject {
  baseScale: number
  type: 'cube' | 'sphere' | 'octahedron'
  speed: number
  phase: number
  color: string
  orbitRadius: number
  orbitSpeed: number
  orbitOffset: number
  band: BandType
  hoverHeight: number
}

const OBJECT_CONFIGS: FloatingObject[] = [
  { baseScale: 0.6, type: 'octahedron', speed: 1.5, phase: 0, color: '#ff0066', orbitRadius: 4, orbitSpeed: 0.3, orbitOffset: 0, band: 'bass', hoverHeight: 2.5 },
  { baseScale: 0.5, type: 'cube', speed: 1.2, phase: 1, color: '#ff4444', orbitRadius: 3.5, orbitSpeed: 0.35, orbitOffset: Math.PI * 0.4, band: 'bass', hoverHeight: 3.0 },
  { baseScale: 0.55, type: 'sphere', speed: 0.9, phase: 2, color: '#00ccff', orbitRadius: 5, orbitSpeed: 0.25, orbitOffset: Math.PI * 0.8, band: 'mid', hoverHeight: 2.8 },
  { baseScale: 0.4, type: 'octahedron', speed: 1.3, phase: 3, color: '#44aaff', orbitRadius: 4.5, orbitSpeed: 0.28, orbitOffset: Math.PI * 1.2, band: 'mid', hoverHeight: 3.2 },
  { baseScale: 0.45, type: 'sphere', speed: 1.1, phase: 4, color: '#00ff88', orbitRadius: 6, orbitSpeed: 0.2, orbitOffset: Math.PI * 1.6, band: 'mid', hoverHeight: 2.4 },
  { baseScale: 0.35, type: 'cube', speed: 1.4, phase: 5, color: '#ffaa00', orbitRadius: 7, orbitSpeed: 0.18, orbitOffset: Math.PI * 0.6, band: 'treble', hoverHeight: 3.5 },
  { baseScale: 0.3, type: 'octahedron', speed: 1.6, phase: 6, color: '#ffff00', orbitRadius: 5.5, orbitSpeed: 0.22, orbitOffset: Math.PI * 1.0, band: 'treble', hoverHeight: 2.2 },
  { baseScale: 0.38, type: 'sphere', speed: 1.0, phase: 7, color: '#ff44ff', orbitRadius: 3, orbitSpeed: 0.32, orbitOffset: Math.PI * 1.4, band: 'treble', hoverHeight: 3.8 },
  { baseScale: 0.5, type: 'cube', speed: 0.8, phase: 8, color: '#ff8800', orbitRadius: 6.5, orbitSpeed: 0.15, orbitOffset: Math.PI * 0.2, band: 'bass', hoverHeight: 2.0 },
  { baseScale: 0.42, type: 'octahedron', speed: 1.2, phase: 9, color: '#44ffcc', orbitRadius: 4.2, orbitSpeed: 0.26, orbitOffset: Math.PI * 1.8, band: 'mid', hoverHeight: 3.4 },
]

function FloatingObjectItem({ config }: { config: FloatingObject }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const trailRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.MeshStandardMaterial>(null)

  useFrame((state) => {
    const bandAmp = useAudioStore.getState().bandAmplitudes
    const amplitude = useAudioStore.getState().averageAmplitude
    const t = state.clock.elapsedTime
    const bandValue = bandAmp[config.band]

    if (meshRef.current) {
      const angle = t * config.orbitSpeed + config.orbitOffset
      const x = Math.cos(angle) * config.orbitRadius
      const z = Math.sin(angle) * config.orbitRadius
      const y = config.hoverHeight + Math.sin(t * config.speed + config.phase) * 1.2

      meshRef.current.position.set(x, y, z)

      const scale = config.baseScale * (0.5 + bandValue * 2.5)
      meshRef.current.scale.setScalar(Math.max(0.1, scale))

      meshRef.current.rotation.x += 0.01 * config.speed * (1 + bandValue)
      meshRef.current.rotation.y += 0.015 * config.speed * (1 + bandValue)
    }

    if (trailRef.current) {
      const angle = t * config.orbitSpeed + config.orbitOffset - 0.08
      const x = Math.cos(angle) * config.orbitRadius
      const z = Math.sin(angle) * config.orbitRadius
      const y = config.hoverHeight + Math.sin(t * config.speed + config.phase) * 1.2
      trailRef.current.position.set(x, y, z)

      const scale = config.baseScale * (0.3 + bandValue * 1.5)
      trailRef.current.scale.setScalar(Math.max(0.05, scale))
      trailRef.current.rotation.copy(meshRef.current?.rotation || new THREE.Euler())

      const trailMat = trailRef.current.material as THREE.MeshBasicMaterial
      trailMat.opacity = 0.05 + bandValue * 0.1
    }

    if (materialRef.current) {
      const hsl = { h: 0, s: 0, l: 0 }
      materialRef.current.color.getHSL(hsl)
      materialRef.current.emissiveIntensity = 0.2 + bandValue * 3
      materialRef.current.color.setHSL(hsl.h, hsl.s, Math.min(1, 0.25 + bandValue * 0.6))
    }
  })

  const geometry = useMemo(() => {
    switch (config.type) {
      case 'cube':
        return <boxGeometry args={[1, 1, 1]} />
      case 'sphere':
        return <sphereGeometry args={[0.5, 32, 32]} />
      case 'octahedron':
        return <octahedronGeometry args={[0.5, 0]} />
    }
  }, [config.type])

  return (
    <>
      <mesh ref={meshRef} castShadow>
        {geometry}
        <meshStandardMaterial
          ref={materialRef}
          color={config.color}
          emissive={config.color}
          emissiveIntensity={0.2}
          roughness={0.25}
          metalness={0.75}
        />
      </mesh>
      <mesh ref={trailRef}>
        {geometry}
        <meshBasicMaterial
          color={config.color}
          transparent
          opacity={0.05}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </>
  )
}

export default function FloatingObjects() {
  return (
    <group>
      {OBJECT_CONFIGS.map((config, i) => (
        <FloatingObjectItem key={i} config={config} />
      ))}
    </group>
  )
}
