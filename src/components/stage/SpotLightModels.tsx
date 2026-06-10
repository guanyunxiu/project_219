import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

interface SpotConfig {
  position: [number, number, number]
  targetAngle: number
  color: string
  band: 'bass' | 'mid' | 'treble'
  sweepSpeed: number
  sweepRange: number
}

const SPOTS: SpotConfig[] = [
  { position: [8, 14, 8], targetAngle: 0, color: '#ff0066', band: 'bass', sweepSpeed: 0.3, sweepRange: 0.6 },
  { position: [-8, 14, 8], targetAngle: Math.PI * 0.33, color: '#00ccff', band: 'mid', sweepSpeed: 0.25, sweepRange: 0.5 },
  { position: [8, 14, -8], targetAngle: Math.PI * 0.66, color: '#8800ff', band: 'treble', sweepSpeed: 0.35, sweepRange: 0.4 },
  { position: [-8, 14, -8], targetAngle: Math.PI, color: '#ff8800', band: 'bass', sweepSpeed: 0.2, sweepRange: 0.7 },
  { position: [0, 16, 10], targetAngle: Math.PI * 1.5, color: '#00ff88', band: 'mid', sweepSpeed: 0.28, sweepRange: 0.3 },
  { position: [0, 16, -10], targetAngle: Math.PI * 0.5, color: '#ff44ff', band: 'treble', sweepSpeed: 0.32, sweepRange: 0.5 },
]

function SpotLightUnit({ config }: { config: SpotConfig }) {
  const groupRef = useRef<THREE.Group>(null)
  const coneRef = useRef<THREE.Mesh>(null)
  const coneMatRef = useRef<THREE.MeshBasicMaterial>(null)
  const lightRef = useRef<THREE.PointLight>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const bandAmp = useAudioStore.getState().bandAmplitudes
    const dominantFreq = useAudioStore.getState().dominantFrequency
    const bandVal = bandAmp[config.band]

    if (groupRef.current) {
      const sweep = Math.sin(t * config.sweepSpeed) * config.sweepRange
      groupRef.current.rotation.y = config.targetAngle + sweep
    }

    if (coneMatRef.current) {
      coneMatRef.current.opacity = 0.02 + bandVal * 0.08
      coneMatRef.current.color.setHSL(
        (dominantFreq + config.targetAngle / (Math.PI * 2)) % 1,
        0.8,
        0.6
      )
    }

    if (lightRef.current) {
      lightRef.current.intensity = 1 + bandVal * 8
      lightRef.current.color.setHSL(
        (dominantFreq + config.targetAngle / (Math.PI * 2)) % 1,
        0.9,
        0.5
      )
    }
  })

  return (
    <group position={config.position}>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.15, 0.25, 0.6, 8]} />
        <meshStandardMaterial color="#222" metalness={0.9} roughness={0.2} />
      </mesh>

      <group ref={groupRef} rotation={[0.3, config.targetAngle, 0]}>
        <mesh position={[0, -3.5, 0]} ref={coneRef}>
          <coneGeometry args={[2.5, 7, 16, 1, true]} />
          <meshBasicMaterial
            ref={coneMatRef}
            color={config.color}
            transparent
            opacity={0.03}
            depthWrite={false}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <pointLight
          ref={lightRef}
          position={[0, -4, 0]}
          color={config.color}
          intensity={1}
          distance={20}
          decay={2}
        />
      </group>
    </group>
  )
}

export default function SpotLightModels() {
  return (
    <group>
      {SPOTS.map((config, i) => (
        <SpotLightUnit key={i} config={config} />
      ))}
    </group>
  )
}
