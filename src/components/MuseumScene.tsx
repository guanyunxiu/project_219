import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import Hall from '@/components/Hall'
import Lighting from '@/components/Lighting'
import ExhibitionZone from '@/components/ExhibitionZone'
import Particles from '@/components/Particles'
import { eraZones, exhibits } from '@/data/exhibits'

function Pathways() {
  return (
    <group>
      {[
        { start: [0, 0, 0] as [number, number, number], end: [0, 0, -8] as [number, number, number], color: '#FF8C42' },
        { start: [0, 0, 0] as [number, number, number], end: [8, 0, 0] as [number, number, number], color: '#FFD700' },
        { start: [0, 0, 0] as [number, number, number], end: [0, 0, 8] as [number, number, number], color: '#7CFC00' },
        { start: [0, 0, 0] as [number, number, number], end: [-8, 0, 0] as [number, number, number], color: '#00BFFF' },
      ].map((path, i) => {
        const dx = path.end[0] - path.start[0]
        const dz = path.end[2] - path.start[2]
        const length = Math.sqrt(dx * dx + dz * dz)
        const centerX = (path.start[0] + path.end[0]) / 2
        const centerZ = (path.start[2] + path.end[2]) / 2
        const angle = Math.atan2(dx, dz)

        return (
          <mesh
            key={i}
            position={[centerX, 0.008, centerZ]}
            rotation={[-Math.PI / 2, 0, -angle]}
          >
            <planeGeometry args={[0.4, length]} />
            <meshStandardMaterial
              color={path.color}
              emissive={path.color}
              emissiveIntensity={0.3}
              transparent
              opacity={0.25}
            />
          </mesh>
        )
      })}

      <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.8, 64]} />
        <meshStandardMaterial
          color="#FFD700"
          emissive="#FFD700"
          emissiveIntensity={0.4}
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  )
}

export default function MuseumScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 14, 28], fov: 50, near: 0.1, far: 100 }}
      gl={{ antialias: true, toneMapping: 3, toneMappingExposure: 1.0 }}
      style={{ width: '100vw', height: '100vh', background: '#0a0a0a' }}
    >
      <fog attach="fog" args={['#0a0a0a', 18, 55]} />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={5}
        maxDistance={35}
        maxPolarAngle={Math.PI / 2.1}
        target={[0, 1, 0]}
      />

      <Hall />
      <Lighting />
      <Pathways />
      <Particles />

      {eraZones.map((zone) => (
        <ExhibitionZone
          key={zone.id}
          zone={zone}
          exhibits={exhibits.filter((e) => e.era === zone.id)}
        />
      ))}

      <EffectComposer>
        <Bloom
          luminanceThreshold={0.5}
          luminanceSmoothing={0.9}
          intensity={1.2}
        />
        <Vignette
          offset={0.3}
          darkness={0.7}
        />
      </EffectComposer>
    </Canvas>
  )
}
