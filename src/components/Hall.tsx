import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

export default function Hall() {
  const glowRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (glowRef.current) {
      glowRef.current.position.y = 5 + Math.sin(state.clock.elapsedTime * 1.5) * 0.15
    }
  })

  const pillarPositions: [number, number][] = [
    [-18, -18], [-18, 0], [-18, 18],
    [0, -18], [0, 18],
    [18, -18], [18, 0], [18, 18],
  ]

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.3} roughness={0.8} />
      </mesh>

      {/* Floor grid pattern */}
      {Array.from({ length: 9 }).map((_, i) => {
        const x = -16 + i * 4
        return (
          <mesh key={`gx-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.005, 0]}>
            <planeGeometry args={[0.02, 36]} />
            <meshStandardMaterial color="#222222" transparent opacity={0.5} />
          </mesh>
        )
      })}
      {Array.from({ length: 9 }).map((_, i) => {
        const z = -16 + i * 4
        return (
          <mesh key={`gz-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, z]}>
            <planeGeometry args={[36, 0.02]} />
            <meshStandardMaterial color="#222222" transparent opacity={0.5} />
          </mesh>
        )
      })}

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 8, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#111111" metalness={0.1} roughness={0.9} />
      </mesh>

      {/* Walls */}
      <mesh position={[0, 4, -20]} castShadow receiveShadow>
        <boxGeometry args={[40, 8, 0.3]} />
        <meshStandardMaterial color="#1e1e1e" />
      </mesh>
      <mesh position={[0, 4, 20]} castShadow receiveShadow>
        <boxGeometry args={[40, 8, 0.3]} />
        <meshStandardMaterial color="#1e1e1e" />
      </mesh>
      <mesh position={[-20, 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 8, 40]} />
        <meshStandardMaterial color="#1e1e1e" />
      </mesh>
      <mesh position={[20, 4, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 8, 40]} />
        <meshStandardMaterial color="#1e1e1e" />
      </mesh>

      {/* Wall baseboards */}
      {[
        { pos: [0, 0.3, -19.8] as [number, number, number], scale: [38, 0.6, 0.1] as [number, number, number] },
        { pos: [0, 0.3, 19.8] as [number, number, number], scale: [38, 0.6, 0.1] as [number, number, number] },
        { pos: [-19.8, 0.3, 0] as [number, number, number], scale: [0.1, 0.6, 38] as [number, number, number] },
        { pos: [19.8, 0.3, 0] as [number, number, number], scale: [0.1, 0.6, 38] as [number, number, number] },
      ].map((board, i) => (
        <mesh key={`board-${i}`} position={board.pos}>
          <boxGeometry args={board.scale} />
          <meshStandardMaterial color="#2a2218" metalness={0.4} roughness={0.6} />
        </mesh>
      ))}

      {/* Wall crown molding */}
      {[
        { pos: [0, 7.8, -19.8] as [number, number, number], scale: [38, 0.2, 0.15] as [number, number, number] },
        { pos: [0, 7.8, 19.8] as [number, number, number], scale: [38, 0.2, 0.15] as [number, number, number] },
        { pos: [-19.8, 7.8, 0] as [number, number, number], scale: [0.15, 0.2, 38] as [number, number, number] },
        { pos: [19.8, 7.8, 0] as [number, number, number], scale: [0.15, 0.2, 38] as [number, number, number] },
      ].map((mold, i) => (
        <mesh key={`mold-${i}`} position={mold.pos}>
          <boxGeometry args={mold.scale} />
          <meshStandardMaterial color="#2a2218" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}

      {/* Pillars with capitals */}
      {pillarPositions.map(([x, z], i) => (
        <group key={`pillar-${i}`} position={[x, 0, z]}>
          {/* Column shaft */}
          <mesh position={[0, 4, 0]} castShadow>
            <cylinderGeometry args={[0.35, 0.45, 7.5, 16]} />
            <meshStandardMaterial color="#2a2a2a" metalness={0.5} roughness={0.5} />
          </mesh>
          {/* Column base */}
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.6, 0.65, 0.2, 16]} />
            <meshStandardMaterial color="#333333" metalness={0.6} roughness={0.4} />
          </mesh>
          {/* Capital (top) */}
          <mesh position={[0, 7.8, 0]}>
            <cylinderGeometry args={[0.65, 0.35, 0.3, 16]} />
            <meshStandardMaterial color="#333333" metalness={0.6} roughness={0.4} />
          </mesh>
          {/* Capital abacus */}
          <mesh position={[0, 8.0, 0]}>
            <boxGeometry args={[1.4, 0.12, 1.4]} />
            <meshStandardMaterial color="#333333" metalness={0.6} roughness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Central decorative archways between zones */}
      {[
        { pos: [0, 4, -6] as [number, number, number], rot: [0, 0, 0] as [number, number, number], scale: [3, 7, 0.2] as [number, number, number] },
        { pos: [0, 4, 6] as [number, number, number], rot: [0, 0, 0] as [number, number, number], scale: [3, 7, 0.2] as [number, number, number] },
        { pos: [-6, 4, 0] as [number, number, number], rot: [0, Math.PI / 2, 0] as [number, number, number], scale: [3, 7, 0.2] as [number, number, number] },
        { pos: [6, 4, 0] as [number, number, number], rot: [0, Math.PI / 2, 0] as [number, number, number], scale: [3, 7, 0.2] as [number, number, number] },
      ].map((arch, i) => (
        <group key={`arch-${i}`} position={arch.pos} rotation={arch.rot}>
          {/* Left pillar */}
          <mesh position={[-1.5, 0, 0]}>
            <boxGeometry args={[0.25, 7, 0.5]} />
            <meshStandardMaterial color="#252525" metalness={0.4} roughness={0.5} />
          </mesh>
          {/* Right pillar */}
          <mesh position={[1.5, 0, 0]}>
            <boxGeometry args={[0.25, 7, 0.5]} />
            <meshStandardMaterial color="#252525" metalness={0.4} roughness={0.5} />
          </mesh>
          {/* Top beam */}
          <mesh position={[0, 3.5, 0]}>
            <boxGeometry args={[3.25, 0.3, 0.5]} />
            <meshStandardMaterial color="#252525" metalness={0.4} roughness={0.5} />
          </mesh>
          {/* Arch curve */}
          <mesh position={[0, 2.5, 0]}>
            <torusGeometry args={[1.2, 0.12, 8, 16, Math.PI]} />
            <meshStandardMaterial color="#2a2a2a" metalness={0.5} roughness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Central glowing orb */}
      <mesh ref={glowRef} position={[0, 5, 0]}>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial
          color="#FFD700"
          emissive="#FFD700"
          emissiveIntensity={1.0}
          toneMapped={false}
        />
      </mesh>

      {/* Central light fixture */}
      <mesh position={[0, 7.9, 0]}>
        <cylinderGeometry args={[1.5, 0.3, 0.15, 32]} />
        <meshStandardMaterial color="#222222" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  )
}
