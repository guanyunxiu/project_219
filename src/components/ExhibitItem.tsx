import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import type { Exhibit } from '@/data/exhibits'
import { useMuseumStore } from '@/store/useMuseumStore'

interface ExhibitItemProps {
  exhibit: Exhibit
}

function StoneAxe({ color, glowColor }: { color: string; glowColor: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })
  return (
    <group ref={ref}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <coneGeometry args={[0.25, 0.7, 6]} />
        <meshStandardMaterial color={color} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0, -0.05, 0]} castShadow>
        <dodecahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial color={color} roughness={0.9} metalness={0.05} />
      </mesh>
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.04, 0.06, 0.35, 8]} />
        <meshStandardMaterial color="#5C4033" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={0.8} toneMapped={false} />
      </mesh>
    </group>
  )
}

function CavePainting({ color, glowColor }: { color: string; glowColor: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.25
    }
  })
  return (
    <group ref={ref}>
      <mesh castShadow>
        <boxGeometry args={[0.9, 0.65, 0.08]} />
        <meshStandardMaterial color={color} roughness={0.95} metalness={0} />
      </mesh>
      <mesh position={[0.2, 0.15, 0.05]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#8B0000" emissive="#8B0000" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[-0.15, 0.05, 0.05]}>
        <coneGeometry args={[0.04, 0.12, 4]} />
        <meshStandardMaterial color="#8B0000" emissive="#8B0000" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, -0.15, 0.05]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#8B0000" emissive="#8B0000" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[-0.25, 0.2, 0.05]}>
        <circleGeometry args={[0.06, 16]} />
        <meshStandardMaterial color="#CD853F" emissive="#CD853F" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={0.8} toneMapped={false} />
      </mesh>
    </group>
  )
}

function GreekColumn({ color, glowColor }: { color: string; glowColor: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })
  return (
    <group ref={ref}>
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.16, 1.4, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.2, 0.12, 0.12, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.3} />
      </mesh>
      <mesh position={[0, -0.78, 0]}>
        <cylinderGeometry args={[0.16, 0.22, 0.1, 16]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.88, 0]}>
        <boxGeometry args={[0.4, 0.06, 0.4]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.3} />
      </mesh>
      {/* Fluting lines */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(angle) * 0.14, 0, Math.sin(angle) * 0.14]}>
            <boxGeometry args={[0.02, 1.4, 0.02]} />
            <meshStandardMaterial color="#E8DCC8" roughness={0.7} />
          </mesh>
        )
      })}
      <mesh position={[0, 1.05, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={0.8} toneMapped={false} />
      </mesh>
    </group>
  )
}

function RomanArch({ color, glowColor }: { color: string; glowColor: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })
  return (
    <group ref={ref}>
      <mesh position={[0, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.3, 0.06, 12, 24, Math.PI]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[-0.3, -0.05, 0]}>
        <boxGeometry args={[0.1, 0.5, 0.1]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh position={[0.3, -0.05, 0]}>
        <boxGeometry args={[0.1, 0.5, 0.1]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.2} />
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <boxGeometry args={[0.7, 0.06, 0.1]} />
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Keystone */}
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[0.1, 0.1, 0.1]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={0.8} toneMapped={false} />
      </mesh>
    </group>
  )
}

function SteamGear({ color, glowColor }: { color: string; glowColor: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.5
    }
  })
  return (
    <group ref={ref}>
      <mesh>
        <torusGeometry args={[0.35, 0.06, 8, 24]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[0.2, 0.04, 8, 16]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.7} />
      </mesh>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i / 8) * Math.PI * 2) * 0.35,
            Math.sin((i / 8) * Math.PI * 2) * 0.35,
            0,
          ]}
          rotation={[0, 0, (i / 8) * Math.PI * 2]}
        >
          <boxGeometry args={[0.14, 0.05, 0.04]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.8} />
        </mesh>
      ))}
      <mesh>
        <cylinderGeometry args={[0.06, 0.06, 0.12, 16]} />
        <meshStandardMaterial color="#333" roughness={0.3} metalness={0.9} />
      </mesh>
      <mesh position={[0, 0, 0.1]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={0.8} toneMapped={false} />
      </mesh>
    </group>
  )
}

function IronRail({ color, glowColor }: { color: string; glowColor: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.15
    }
  })
  return (
    <group ref={ref}>
      <mesh position={[0, 0.05, -0.12]} castShadow>
        <boxGeometry args={[1.2, 0.04, 0.04]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.05, 0.12]} castShadow>
        <boxGeometry args={[1.2, 0.04, 0.04]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.8} />
      </mesh>
      {[-0.4, -0.15, 0.1, 0.35].map((x, i) => (
        <mesh key={i} position={[x, -0.02, 0]}>
          <boxGeometry args={[0.08, 0.06, 0.28]} />
          <meshStandardMaterial color="#5C4033" roughness={0.8} />
        </mesh>
      ))}
      {/* Mini steam engine on the rail */}
      <mesh position={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[0.3, 0.2, 0.18]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0.2, 0.35, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.15, 8]} />
        <meshStandardMaterial color="#8B0000" roughness={0.5} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={0.8} toneMapped={false} />
      </mesh>
    </group>
  )
}

function QuantumChip({ color, glowColor }: { color: string; glowColor: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.4
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
    }
  })
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(0.45, 0.45, 0.45)), [])
  return (
    <group ref={ref}>
      <mesh castShadow>
        <boxGeometry args={[0.45, 0.45, 0.45]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} transparent opacity={0.7} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={glowColor} />
      </lineSegments>
      {/* Circuit traces */}
      {[-1, 0, 1].map((y) => (
        <mesh key={y} position={[0, y * 0.15, 0.23]}>
          <boxGeometry args={[0.35, 0.01, 0.01]} />
          <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={1.5} toneMapped={false} />
        </mesh>
      ))}
      {/* Inner core */}
      <mesh>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={0.8} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Starship({ color, glowColor }: { color: string; glowColor: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.3
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.05
    }
  })
  return (
    <group ref={ref}>
      <mesh rotation={[Math.PI, 0, 0]} castShadow>
        <coneGeometry args={[0.12, 0.9, 8]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.12, 0.08, 0.15, 8]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[-0.2, 0.15, 0]} rotation={[0, 0, Math.PI / 4]}>
        <coneGeometry args={[0.08, 0.35, 4]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[0.2, 0.15, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <coneGeometry args={[0.08, 0.35, 4]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.7} />
      </mesh>
      {/* Engine glow */}
      <mesh position={[0, 0.45, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={2} toneMapped={false} />
      </mesh>
      {/* Engine trail */}
      <mesh position={[0, 0.55, 0]}>
        <coneGeometry args={[0.04, 0.3, 8]} />
        <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={1} transparent opacity={0.5} toneMapped={false} />
      </mesh>
    </group>
  )
}

function ExhibitModel({ id, color, glowColor }: { id: string; color: string; glowColor: string }) {
  switch (id) {
    case 'stone-axe':
      return <StoneAxe color={color} glowColor={glowColor} />
    case 'cave-painting':
      return <CavePainting color={color} glowColor={glowColor} />
    case 'greek-column':
      return <GreekColumn color={color} glowColor={glowColor} />
    case 'roman-arch':
      return <RomanArch color={color} glowColor={glowColor} />
    case 'steam-gear':
      return <SteamGear color={color} glowColor={glowColor} />
    case 'iron-rail':
      return <IronRail color={color} glowColor={glowColor} />
    case 'quantum-chip':
      return <QuantumChip color={color} glowColor={glowColor} />
    case 'starship':
      return <Starship color={color} glowColor={glowColor} />
    default:
      return <StoneAxe color={color} glowColor={glowColor} />
  }
}

export default function ExhibitItem({ exhibit }: ExhibitItemProps) {
  const [hovered, setHovered] = useState(false)
  const groupRef = useRef<THREE.Group>(null)
  const targetScale = hovered ? 1.15 : 1.0
  const setSelectedExhibit = useMuseumStore((s) => s.setSelectedExhibit)

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        1 - Math.pow(0.001, delta)
      )
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <group
        ref={groupRef}
        position={[0, 1.0, 0]}
        onClick={() => setSelectedExhibit(exhibit)}
        onPointerOver={() => {
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
      >
        <ExhibitModel id={exhibit.id} color={exhibit.color} glowColor={exhibit.glowColor} />
        {hovered && (
          <mesh position={[0, 1.5, 0]}>
            <ringGeometry args={[0.4, 0.5, 32]} />
            <meshBasicMaterial color={exhibit.glowColor} transparent opacity={0.6} side={THREE.DoubleSide} />
          </mesh>
        )}
      </group>
    </Float>
  )
}
