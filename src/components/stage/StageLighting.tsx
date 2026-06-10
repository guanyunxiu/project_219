import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

export default function StageLighting() {
  const light1Ref = useRef<THREE.PointLight>(null)
  const light2Ref = useRef<THREE.PointLight>(null)
  const light3Ref = useRef<THREE.PointLight>(null)
  const light4Ref = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const bandAmp = useAudioStore.getState().bandAmplitudes
    const amplitude = useAudioStore.getState().averageAmplitude
    const dominantFreq = useAudioStore.getState().dominantFrequency
    const beat = useAudioStore.getState().beat
    const t = state.clock.elapsedTime

    if (light1Ref.current) {
      light1Ref.current.intensity = 2 + bandAmp.bass * 12 + (beat ? 6 : 0)
      light1Ref.current.position.x = Math.cos(t * 0.5) * 8
      light1Ref.current.position.z = Math.sin(t * 0.5) * 8
      light1Ref.current.position.y = 5 + bandAmp.bass * 3
      light1Ref.current.color.setHSL((dominantFreq + 0.0) % 1, 0.9, 0.5)
    }

    if (light2Ref.current) {
      light2Ref.current.intensity = 1.5 + bandAmp.mid * 10 + (beat ? 4 : 0)
      light2Ref.current.position.x = Math.cos(t * 0.3 + 2) * 6
      light2Ref.current.position.z = Math.sin(t * 0.3 + 2) * 6
      light2Ref.current.position.y = 4 + bandAmp.mid * 2
      light2Ref.current.color.setHSL((dominantFreq + 0.33) % 1, 0.85, 0.5)
    }

    if (light3Ref.current) {
      light3Ref.current.intensity = 1 + bandAmp.treble * 9 + (beat ? 3 : 0)
      light3Ref.current.position.x = Math.cos(t * 0.7 + 4) * 10
      light3Ref.current.position.z = Math.sin(t * 0.7 + 4) * 10
      light3Ref.current.position.y = 6 + bandAmp.treble * 2
      light3Ref.current.color.setHSL((dominantFreq + 0.66) % 1, 0.8, 0.5)
    }

    if (light4Ref.current) {
      light4Ref.current.intensity = 0.5 + amplitude * 5 + (beat ? 8 : 0)
      light4Ref.current.color.setHSL(
        (dominantFreq + t * 0.02) % 1,
        0.85,
        0.5
      )
    }
  })

  return (
    <>
      <ambientLight intensity={0.06} color="#1a1a3e" />

      <directionalLight
        position={[5, 12, 5]}
        intensity={0.15}
        color="#ffffff"
      />

      <pointLight
        ref={light1Ref}
        position={[8, 5, 0]}
        color="#ff0066"
        intensity={2}
        distance={25}
        decay={2}
      />

      <pointLight
        ref={light2Ref}
        position={[0, 4, 8]}
        color="#00ccff"
        intensity={1.5}
        distance={25}
        decay={2}
      />

      <pointLight
        ref={light3Ref}
        position={[-8, 6, 0]}
        color="#8800ff"
        intensity={1}
        distance={28}
        decay={2}
      />

      <pointLight
        ref={light4Ref}
        position={[0, 3, 0]}
        color="#ffffff"
        intensity={0.5}
        distance={12}
        decay={2}
      />
    </>
  )
}
