import { Circle, Text } from '@react-three/drei'
import type { EraZone, Exhibit } from '@/data/exhibits'
import ExhibitItem from '@/components/ExhibitItem'
import Pedestal from '@/components/Pedestal'

interface ExhibitionZoneProps {
  zone: EraZone
  exhibits: Exhibit[]
}

export default function ExhibitionZone({ zone, exhibits }: ExhibitionZoneProps) {
  return (
    <group position={zone.position}>
      <Circle
        rotation-x={-Math.PI / 2}
        position={[0, 0.01, 0]}
        args={[4, 64]}
      >
        <meshStandardMaterial
          color={zone.groundColor}
          transparent
          opacity={0.7}
        />
      </Circle>

      <mesh position={[0, 0.02, 0]} rotation-x={-Math.PI / 2}>
        <torusGeometry args={[4, 0.04, 16, 100]} />
        <meshStandardMaterial emissive={zone.spotColor} emissiveIntensity={1.2} toneMapped={false} />
      </mesh>

      <mesh position={[0, 0.015, 0]} rotation-x={-Math.PI / 2}>
        <torusGeometry args={[3.2, 0.02, 16, 100]} />
        <meshStandardMaterial emissive={zone.spotColor} emissiveIntensity={0.4} transparent opacity={0.5} />
      </mesh>

      <Text
        position={[0, 0.05, -4.8]}
        rotation-x={-Math.PI / 2}
        fontSize={0.55}
        color={zone.color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {zone.label}
      </Text>

      <Text
        position={[0, 3.2, -4.5]}
        rotation-x={-Math.PI / 6}
        fontSize={0.35}
        color={zone.spotColor}
        anchorX="center"
        anchorY="middle"
        fillOpacity={0.6}
      >
        {zone.label}
      </Text>

      {exhibits.map((exhibit) => (
        <group key={exhibit.id} position={exhibit.position}>
          <Pedestal glowColor={exhibit.glowColor} />
          <ExhibitItem exhibit={exhibit} />
        </group>
      ))}
    </group>
  )
}
