import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

const MAX_PARTICLES = 3000
const BASE_PARTICLES = 600

export default function StageParticles() {
  const meshRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.PointsMaterial>(null)
  const activeCountRef = useRef(BASE_PARTICLES)

  const { positions, speeds, phases, colors } = useMemo(() => {
    const pos = new Float32Array(MAX_PARTICLES * 3)
    const spd = new Float32Array(MAX_PARTICLES)
    const pha = new Float32Array(MAX_PARTICLES)
    const col = new Float32Array(MAX_PARTICLES * 3)

    for (let i = 0; i < MAX_PARTICLES; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 1 + Math.random() * 14
      pos[i * 3] = Math.cos(angle) * radius
      pos[i * 3 + 1] = Math.random() * 12
      pos[i * 3 + 2] = Math.sin(angle) * radius
      spd[i] = 0.002 + Math.random() * 0.015
      pha[i] = Math.random() * Math.PI * 2

      const hue = Math.random()
      const c = new THREE.Color().setHSL(hue, 0.85, 0.65)
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, speeds: spd, phases: pha, colors: col }
  }, [])

  useFrame((state) => {
    const amplitude = useAudioStore.getState().averageAmplitude
    const bandAmp = useAudioStore.getState().bandAmplitudes
    const beat = useAudioStore.getState().beat
    const dominantFreq = useAudioStore.getState().dominantFrequency
    if (!meshRef.current) return

    const targetCount = Math.floor(BASE_PARTICLES + amplitude * (MAX_PARTICLES - BASE_PARTICLES))
    if (beat) {
      activeCountRef.current = Math.min(MAX_PARTICLES, activeCountRef.current + 400)
    }
    activeCountRef.current = Math.floor(THREE.MathUtils.lerp(activeCountRef.current, targetCount, 0.05))

    const posArr = meshRef.current.geometry.attributes.position.array as Float32Array
    const colArr = meshRef.current.geometry.attributes.color.array as Float32Array
    const t = state.clock.elapsedTime

    for (let i = 0; i < activeCountRef.current; i++) {
      const idx = i * 3
      posArr[idx + 1] += speeds[i] * (1 + amplitude * 6)

      const xSwing = Math.sin(t * 0.5 + phases[i]) * 0.006 * (1 + bandAmp.mid * 4)
      const zSwing = Math.cos(t * 0.5 + phases[i]) * 0.006 * (1 + bandAmp.mid * 4)
      posArr[idx] += xSwing
      posArr[idx + 2] += zSwing

      const dist = Math.sqrt(posArr[idx] * posArr[idx] + posArr[idx + 2] * posArr[idx + 2])
      if (dist > 16) {
        const scale = 14 / dist
        posArr[idx] *= scale
        posArr[idx + 2] *= scale
      }

      if (posArr[idx + 1] > 14) {
        posArr[idx + 1] = 0
        const angle = Math.random() * Math.PI * 2
        const radius = 1 + Math.random() * 14
        posArr[idx] = Math.cos(angle) * radius
        posArr[idx + 2] = Math.sin(angle) * radius
      }

      if (i % 3 === 0) {
        const c = new THREE.Color().setHSL(
          (dominantFreq + i * 0.001) % 1,
          0.85,
          0.5 + amplitude * 0.3
        )
        colArr[idx] = c.r
        colArr[idx + 1] = c.g
        colArr[idx + 2] = c.b
      }
    }

    for (let i = activeCountRef.current; i < MAX_PARTICLES; i++) {
      const idx = i * 3
      posArr[idx + 1] = -100
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true
    meshRef.current.geometry.attributes.color.needsUpdate = true
    meshRef.current.geometry.setDrawRange(0, activeCountRef.current)

    if (materialRef.current) {
      materialRef.current.size = 0.04 + amplitude * 0.12
      materialRef.current.opacity = 0.2 + amplitude * 0.6
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={MAX_PARTICLES}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={MAX_PARTICLES}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        size={0.04}
        transparent
        opacity={0.2}
        sizeAttenuation
        depthWrite={false}
        vertexColors
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
