import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import StageGround from '@/components/stage/StageGround'
import CenterSphere from '@/components/stage/CenterSphere'
import FloatingObjects from '@/components/stage/FloatingObjects'
import StageParticles from '@/components/stage/StageParticles'
import StageLighting from '@/components/stage/StageLighting'
import FrequencyBars from '@/components/stage/FrequencyBars'
import BeatFlash from '@/components/stage/BeatFlash'
import Shockwave from '@/components/stage/Shockwave'
import CameraController from '@/components/stage/CameraController'
import StageRings from '@/components/stage/StageRings'
import SpotLightModels from '@/components/stage/SpotLightModels'
import { useAudioStore } from '@/store/useAudioStore'

function DynamicBloom() {
  const bloomRef = useRef<any>(null)
  const intensityRef = useRef(1.8)

  useFrame(() => {
    if (!bloomRef.current) return
    const beat = useAudioStore.getState().beat
    const amplitude = useAudioStore.getState().averageAmplitude

    if (beat) {
      intensityRef.current = 4.5
    }

    const targetIntensity = 1.5 + amplitude * 2.5
    intensityRef.current = THREE.MathUtils.lerp(intensityRef.current, targetIntensity, 0.06)

    bloomRef.current.intensity = intensityRef.current
  })

  return (
    <Bloom
      ref={bloomRef}
      luminanceThreshold={0.15}
      luminanceSmoothing={0.85}
      intensity={1.8}
      mipmapBlur
    />
  )
}

export default function MusicScene() {
  const bloomEnabled = useAudioStore((s) => s.bloomEnabled)
  const particlesEnabled = useAudioStore((s) => s.particlesEnabled)

  return (
    <Canvas
      shadows
      camera={{ position: [0, 10, 20], fov: 50, near: 0.1, far: 200 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.0 }}
      style={{ width: '100vw', height: '100vh', background: '#030308' }}
    >
      <fog attach="fog" args={['#030308', 20, 60]} />

      <CameraController />

      <StageLighting />
      <SpotLightModels />
      <StageRings />
      <StageGround />
      <CenterSphere />
      <FloatingObjects />
      <FrequencyBars />
      <Shockwave />
      <BeatFlash />
      {particlesEnabled && <StageParticles />}

      {bloomEnabled && (
        <EffectComposer>
          <DynamicBloom />
          <Vignette
            offset={0.15}
            darkness={0.7}
            blendFunction={BlendFunction.NORMAL}
          />
        </EffectComposer>
      )}
    </Canvas>
  )
}
