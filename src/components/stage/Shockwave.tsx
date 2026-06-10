import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

interface ShockwaveRing {
  radius: number
  opacity: number
  active: boolean
}

const MAX_WAVES = 4

export default function Shockwave() {
  const ringsRef = useRef<(THREE.Mesh | null)[]>([])
  const matRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([])
  const wavesRef = useRef<ShockwaveRing[]>(
    Array.from({ length: MAX_WAVES }, () => ({ radius: 0.5, opacity: 0, active: false }))
  )
  const nextWaveIdx = useRef(0)

  useFrame(() => {
    const beat = useAudioStore.getState().beat
    const dominantFreq = useAudioStore.getState().dominantFrequency

    if (beat) {
      const idx = nextWaveIdx.current
      wavesRef.current[idx] = { radius: 0.5, opacity: 0.9, active: true }
      nextWaveIdx.current = (idx + 1) % MAX_WAVES
    }

    for (let i = 0; i < MAX_WAVES; i++) {
      const wave = wavesRef.current[i]
      const mesh = ringsRef.current[i]
      const mat = matRefs.current[i]
      if (!wave.active || !mesh || !mat) continue

      wave.radius += 0.25
      wave.opacity -= 0.018

      if (wave.opacity <= 0) {
        wave.active = false
        wave.opacity = 0
        mat.opacity = 0
        continue
      }

      mesh.scale.setScalar(wave.radius)
      mat.opacity = wave.opacity
      mat.color.setHSL(dominantFreq, 0.8, 0.7)
    }
  })

  return (
    <group position={[0, 0.02, 0]}>
      {Array.from({ length: MAX_WAVES }, (_, i) => (
        <mesh
          key={i}
          ref={(el) => { ringsRef.current[i] = el }}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[0.5, 0.5, 0.5]}
        >
          <ringGeometry args={[0.95, 1.05, 64]} />
          <meshBasicMaterial
            ref={(el) => { matRefs.current[i] = el }}
            color="#ffffff"
            transparent
            opacity={0}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  )
}
