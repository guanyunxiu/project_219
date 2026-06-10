import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

const PARTICLE_COUNT = 800

export default function StageParticles() {
  const meshRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.PointsMaterial>(null)

  const { positions, speeds, phases, colors } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3)
    const spd = new Float32Array(PARTICLE_COUNT)
    const pha = new Float32Array(PARTICLE_COUNT)
    const col = new Float32Array(PARTICLE_COUNT * 3)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 1 + Math.random() * 12
      pos[i * 3] = Math.cos(angle) * radius
      pos[i * 3 + 1] = Math.random() * 10
      pos[i * 3 + 2] = Math.sin(angle) * radius
      spd[i] = 0.002 + Math.random() * 0.01
      pha[i] = Math.random() * Math.PI * 2

      const hue = Math.random()
      const c = new THREE.Color().setHSL(hue, 0.8, 0.6)
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, speeds: spd, phases: pha, colors: col }
  }, [])

  useFrame((state) => {
    const amplitude = useAudioStore.getState().averageAmplitude
    const bandAmp = useAudioStore.getState().bandAmplitudes
    if (!meshRef.current) return

    const posArr = meshRef.current.geometry.attributes.position.array as Float32Array
    const t = state.clock.elapsedTime

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const idx = i * 3
      posArr[idx + 1] += speeds[i] * (1 + amplitude * 5)

      const xSwing = Math.sin(t * 0.5 + phases[i]) * 0.004 * (1 + bandAmp.mid * 3)
      const zSwing = Math.cos(t * 0.5 + phases[i]) * 0.004 * (1 + bandAmp.mid * 3)
      posArr[idx] += xSwing
      posArr[idx + 2] += zSwing

      const dist = Math.sqrt(posArr[idx] * posArr[idx] + posArr[idx + 2] * posArr[idx + 2])
      if (dist > 14) {
        const scale = 12 / dist
        posArr[idx] *= scale
        posArr[idx + 2] *= scale
      }

      if (posArr[idx + 1] > 10) {
        posArr[idx + 1] = 0
        const angle = Math.random() * Math.PI * 2
        const radius = 1 + Math.random() * 12
        posArr[idx] = Math.cos(angle) * radius
        posArr[idx + 2] = Math.sin(angle) * radius
      }
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true

    if (materialRef.current) {
      materialRef.current.size = 0.04 + amplitude * 0.1
      materialRef.current.opacity = 0.25 + amplitude * 0.55
    }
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
        <bufferAttribute
          attach="attributes-color"
          count={PARTICLE_COUNT}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.04}
        transparent
        opacity={0.25}
        sizeAttenuation
        depthWrite={false}
        vertexColors
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
