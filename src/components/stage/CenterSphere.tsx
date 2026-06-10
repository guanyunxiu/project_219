import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

const WAVE_POINTS = 128
const WAVE_RADIUS = 2.2

export default function CenterSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)
  const glowRef = useRef<THREE.Mesh>(null)
  const innerGlowRef = useRef<THREE.Mesh>(null)
  const waveLineRef = useRef<THREE.Line>(null)

  const waveLine = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(WAVE_POINTS * 3)
    for (let i = 0; i < WAVE_POINTS; i++) {
      const angle = (i / WAVE_POINTS) * Math.PI * 2
      positions[i * 3] = Math.cos(angle) * WAVE_RADIUS
      positions[i * 3 + 1] = 0
      positions[i * 3 + 2] = Math.sin(angle) * WAVE_RADIUS
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const mat = new THREE.LineBasicMaterial({
      color: '#00ffcc',
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const line = new THREE.Line(geo, mat)
    return line
  }, [])

  useFrame((state) => {
    const amplitude = useAudioStore.getState().averageAmplitude
    const bandAmp = useAudioStore.getState().bandAmplitudes
    const t = state.clock.elapsedTime

    if (meshRef.current) {
      const baseScale = 1 + amplitude * 1.5
      meshRef.current.scale.setScalar(baseScale)
      meshRef.current.rotation.y += 0.008
      meshRef.current.rotation.x += 0.004

      const hue = 0.55 + amplitude * 0.15
      const lightness = 0.3 + amplitude * 0.4
      const mat = meshRef.current.material as THREE.MeshStandardMaterial
      mat.color.setHSL(hue, 0.8, lightness)
      mat.emissive.setHSL(hue, 0.9, lightness * 0.6)
      mat.emissiveIntensity = 0.5 + amplitude * 2.5
    }

    if (wireRef.current) {
      wireRef.current.scale.setScalar(1 + amplitude * 1.5)
      wireRef.current.rotation.y -= 0.012
      wireRef.current.rotation.z += 0.006
      const wireMat = wireRef.current.material as THREE.MeshBasicMaterial
      wireMat.opacity = 0.15 + amplitude * 0.3
    }

    if (glowRef.current) {
      const glowScale = 1.8 + amplitude * 2.5 + Math.sin(t * 2) * 0.1
      glowRef.current.scale.setScalar(glowScale)
      ;(glowRef.current.material as THREE.MeshBasicMaterial).opacity = 0.06 + amplitude * 0.18
    }

    if (innerGlowRef.current) {
      const innerScale = 0.6 + bandAmp.bass * 1.2
      innerGlowRef.current.scale.setScalar(innerScale)
      const innerMat = innerGlowRef.current.material as THREE.MeshBasicMaterial
      innerMat.opacity = 0.15 + bandAmp.bass * 0.4
    }

    if (waveLineRef.current) {
      const timeData = useAudioStore.getState().timeDomainData
      const posAttr = waveLineRef.current.geometry.attributes.position
      const arr = posAttr.array as Float32Array

      for (let i = 0; i < WAVE_POINTS; i++) {
        const angle = (i / WAVE_POINTS) * Math.PI * 2
        let displacement = 0
        if (timeData.length > 0) {
          const idx = Math.floor((i / WAVE_POINTS) * timeData.length)
          displacement = ((timeData[idx] || 128) - 128) / 128
        }
        const r = WAVE_RADIUS + displacement * 0.8
        arr[i * 3] = Math.cos(angle) * r
        arr[i * 3 + 1] = Math.sin(t * 3 + angle * 4) * 0.1 + displacement * 0.3
        arr[i * 3 + 2] = Math.sin(angle) * r
      }
      posAttr.needsUpdate = true

      const lineMat = waveLineRef.current.material as THREE.LineBasicMaterial
      lineMat.opacity = 0.3 + amplitude * 0.6
    }
  })

  return (
    <group position={[0, 3, 0]}>
      <mesh ref={meshRef} castShadow>
        <icosahedronGeometry args={[1, 4]} />
        <meshStandardMaterial
          color="#4400ff"
          emissive="#4400ff"
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.85}
        />
      </mesh>

      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.02, 2]} />
        <meshBasicMaterial
          color="#aa88ff"
          wireframe
          transparent
          opacity={0.15}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={glowRef}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color="#6622ff"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={innerGlowRef}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshBasicMaterial
          color="#ff0066"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      <primitive ref={waveLineRef} object={waveLine} />
    </group>
  )
}
