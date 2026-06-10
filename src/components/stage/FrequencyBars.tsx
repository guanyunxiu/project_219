import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

const BAR_COUNT = 64
const RING_RADIUS = 9

export default function FrequencyBars() {
  const groupRef = useRef<THREE.Group>(null)
  const barRefs = useRef<(THREE.Mesh | null)[]>([])
  const materialRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([])

  const barAngles = useMemo(() => {
    return Array.from({ length: BAR_COUNT }, (_, i) => (i / BAR_COUNT) * Math.PI * 2)
  }, [])

  const barColors = useMemo(() => {
    return Array.from({ length: BAR_COUNT }, (_, i) => {
      const ratio = i / BAR_COUNT
      if (ratio < 0.33) return new THREE.Color().setHSL(0.0 + ratio * 0.3, 0.9, 0.5)
      if (ratio < 0.66) return new THREE.Color().setHSL(0.3 + (ratio - 0.33) * 1.5, 0.9, 0.5)
      return new THREE.Color().setHSL(0.55 + (ratio - 0.66) * 1.2, 0.9, 0.5)
    })
  }, [])

  useFrame(() => {
    const freqData = useAudioStore.getState().frequencyData
    const bandAmp = useAudioStore.getState().bandAmplitudes

    if (freqData.length === 0) {
      barRefs.current.forEach((mesh, i) => {
        if (mesh) {
          mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, 0.05, 0.1)
        }
      })
      return
    }

    const binsPerBar = Math.floor(freqData.length / BAR_COUNT)

    for (let i = 0; i < BAR_COUNT; i++) {
      const mesh = barRefs.current[i]
      const mat = materialRefs.current[i]
      if (!mesh) continue

      let binSum = 0
      const start = i * binsPerBar
      for (let j = start; j < start + binsPerBar && j < freqData.length; j++) {
        binSum += freqData[j]
      }
      const normalized = binSum / binsPerBar / 255

      const targetHeight = Math.max(0.05, normalized * 6)
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetHeight, 0.15)
      mesh.position.y = mesh.scale.y * 0.5

      if (mat) {
        const ratio = i / BAR_COUNT
        let bandBoost = 1
        if (ratio < 0.33) bandBoost = 1 + bandAmp.bass * 0.5
        else if (ratio < 0.66) bandBoost = 1 + bandAmp.mid * 0.5
        else bandBoost = 1 + bandAmp.treble * 0.5

        mat.emissiveIntensity = 0.2 + normalized * 3 * bandBoost
        const hsl = { h: 0, s: 0, l: 0 }
        mat.color.getHSL(hsl)
        mat.color.setHSL(hsl.h, hsl.s, Math.min(1, 0.3 + normalized * 0.6))
      }
    }

    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001
    }
  })

  return (
    <group ref={groupRef}>
      {barAngles.map((angle, i) => {
        const x = Math.cos(angle) * RING_RADIUS
        const z = Math.sin(angle) * RING_RADIUS

        return (
          <mesh
            key={i}
            ref={(el) => { barRefs.current[i] = el }}
            position={[x, 0.025, z]}
            scale={[1, 0.05, 1]}
          >
            <boxGeometry args={[0.18, 1, 0.18]} />
            <meshStandardMaterial
              ref={(el) => { materialRefs.current[i] = el }}
              color={barColors[i]}
              emissive={barColors[i]}
              emissiveIntensity={0.2}
              roughness={0.4}
              metalness={0.6}
            />
          </mesh>
        )
      })}
    </group>
  )
}
