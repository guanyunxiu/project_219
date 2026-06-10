import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import StageGround from '@/components/stage/StageGround'
import CenterSphere from '@/components/stage/CenterSphere'
import FloatingObjects from '@/components/stage/FloatingObjects'
import StageParticles from '@/components/stage/StageParticles'
import StageLighting from '@/components/stage/StageLighting'
import FrequencyBars from '@/components/stage/FrequencyBars'
import { useAudioStore } from '@/store/useAudioStore'

export default function MusicScene() {
  const bloomEnabled = useAudioStore((s) => s.bloomEnabled)
  const particlesEnabled = useAudioStore((s) => s.particlesEnabled)
  const autoRotate = useAudioStore((s) => s.autoRotate)

  return (
    <Canvas
      shadows
      camera={{ position: [0, 10, 20], fov: 50, near: 0.1, far: 100 }}
      gl={{ antialias: true, toneMapping: 3, toneMappingExposure: 1.0 }}
      style={{ width: '100vw', height: '100vh', background: '#030308' }}
    >
      <fog attach="fog" args={['#030308', 18, 50]} />

      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={6}
        maxDistance={35}
        maxPolarAngle={Math.PI / 2.1}
        autoRotate={autoRotate}
        autoRotateSpeed={0.4}
        target={[0, 2, 0]}
      />

      <StageLighting />
      <StageGround />
      <CenterSphere />
      <FloatingObjects />
      <FrequencyBars />
      {particlesEnabled && <StageParticles />}

      {bloomEnabled && (
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            intensity={1.8}
            mipmapBlur
          />
          <Vignette
            offset={0.15}
            darkness={0.7}
          />
        </EffectComposer>
      )}
    </Canvas>
  )
}
