import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

const RING_STEPS = [
  { innerRadius: 0, outerRadius: 3, height: 0.15, color: '#1a0a2e' },
  { innerRadius: 3, outerRadius: 5.5, height: 0.1, color: '#150830' },
  { innerRadius: 5.5, outerRadius: 8, height: 0.07, color: '#100628' },
  { innerRadius: 8, outerRadius: 10.5, height: 0.04, color: '#0b0420' },
  { innerRadius: 10.5, outerRadius: 13, height: 0.02, color: '#060218' },
]

export default function StageRings() {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([])
  const matRefs = useRef<(THREE.MeshStandardMaterial | null)[]>([])

  useFrame((state) => {
    const bandAmp = useAudioStore.getState().bandAmplitudes
    const beat = useAudioStore.getState().beat
    const amplitude = useAudioStore.getState().averageAmplitude
    const t = state.clock.elapsedTime

    for (let i = 0; i < RING_STEPS.length; i++) {
      const mat = matRefs.current[i]
      if (!mat) continue

      let bandVal = 0
      if (i === 0) bandVal = bandAmp.bass
      else if (i <= 2) bandVal = bandAmp.mid
      else bandVal = bandAmp.treble

      const baseEmissive = 0.02 + bandVal * 0.15
      const beatBoost = beat ? 0.3 * (1 - i * 0.15) : 0
      mat.emissiveIntensity = baseEmissive + beatBoost

      const hue = 0.7 + i * 0.06 + amplitude * 0.1
      mat.emissive.setHSL(hue % 1, 0.6, 0.15 + bandVal * 0.3)

      if (beat && i === 0) {
        mat.color.setHSL(hue % 1, 0.4, 0.12 + bandVal * 0.15)
      }
    }
  })

  return (
    <group position={[0, -0.15, 0]}>
      {RING_STEPS.map((step, i) => (
        <mesh
          key={i}
          ref={(el) => { meshRefs.current[i] = el }}
          position={[0, step.height * i - 0.1, 0]}
          receiveShadow
        >
          <cylinderGeometry args={[step.outerRadius, step.outerRadius, step.height, 64, 1, i > 0]} />
          <meshStandardMaterial
            ref={(el) => { matRefs.current[i] = el }}
            color={step.color}
            emissive={step.color}
            emissiveIntensity={0.02}
            roughness={0.7}
            metalness={0.3}
            transparent
            opacity={0.95}
          />
        </mesh>
      ))}

      <mesh position={[0, -0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3, 3.08, 64]} />
        <meshBasicMaterial color="#4400ff" transparent opacity={0.15} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0, -0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.5, 5.56, 64]} />
        <meshBasicMaterial color="#00ccff" transparent opacity={0.1} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh position={[0, -0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[8, 8.05, 64]} />
        <meshBasicMaterial color="#00ffaa" transparent opacity={0.08} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  )
}
