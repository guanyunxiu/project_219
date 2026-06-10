import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore } from '@/store/useAudioStore'

export default function StageGround() {
  const meshRef = useRef<THREE.Mesh>(null)
  const gridRef = useRef<THREE.GridHelper>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  const gridTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 1024
    const ctx = canvas.getContext('2d')!

    ctx.fillStyle = '#050510'
    ctx.fillRect(0, 0, 1024, 1024)

    ctx.strokeStyle = '#1a1a3a'
    ctx.lineWidth = 0.8
    const step = 32
    for (let i = 0; i <= 1024; i += step) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, 1024)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(1024, i)
      ctx.stroke()
    }

    ctx.strokeStyle = '#2a1a4a'
    ctx.lineWidth = 1.5
    const majorStep = 128
    for (let i = 0; i <= 1024; i += majorStep) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, 1024)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(1024, i)
      ctx.stroke()
    }

    const cx = 512, cy = 512
    for (let r = 64; r <= 512; r += 96) {
      ctx.beginPath()
      ctx.arc(cx, cy, r, 0, Math.PI * 2)
      ctx.strokeStyle = r % 192 === 64 ? '#2a1a4a' : '#1a1a3a'
      ctx.lineWidth = r % 192 === 64 ? 1.5 : 0.8
      ctx.stroke()
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.RepeatWrapping
    texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(4, 4)
    return texture
  }, [])

  const beatFlashRef = useRef(0)

  useFrame((state) => {
    const amplitude = useAudioStore.getState().averageAmplitude
    const bandAmp = useAudioStore.getState().bandAmplitudes
    const beat = useAudioStore.getState().beat
    const dominantFreq = useAudioStore.getState().dominantFrequency
    const t = state.clock.elapsedTime

    if (beat) {
      beatFlashRef.current = 1
    }
    beatFlashRef.current *= 0.9

    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002
      const mat = meshRef.current.material as THREE.MeshStandardMaterial
      const flashHue = dominantFreq > 0 ? dominantFreq : 0.65
      mat.color.setHSL(flashHue, 0.3 + beatFlashRef.current * 0.4, 0.03 + amplitude * 0.12 + beatFlashRef.current * 0.08)
      mat.emissiveIntensity = 0.08 + amplitude * 0.6 + beatFlashRef.current * 1.2
      mat.emissive.setHSL(flashHue, 0.5, 0.15 + beatFlashRef.current * 0.3)
    }
    if (gridRef.current) {
      gridRef.current.rotation.y += 0.002
      const mat = gridRef.current.material
      const flashColor = new THREE.Color().setHSL(dominantFreq > 0 ? dominantFreq : 0.7, 0.4 + beatFlashRef.current * 0.4, 0.15 + beatFlashRef.current * 0.25)
      if (Array.isArray(mat)) {
        (mat as THREE.LineBasicMaterial[]).forEach((c) => { c.color.lerp(flashColor, 0.1) })
      } else if (mat instanceof THREE.LineBasicMaterial) {
        mat.color.lerp(flashColor, 0.1)
      }
    }

    if (ring1Ref.current) {
      const mat = ring1Ref.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.4 + bandAmp.bass * 2.5
      mat.opacity = 0.5 + bandAmp.bass * 0.4
      ring1Ref.current.rotation.z = t * 0.1
    }

    if (ring2Ref.current) {
      const mat = ring2Ref.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.3 + bandAmp.mid * 2.0
      mat.opacity = 0.4 + bandAmp.mid * 0.4
      ring2Ref.current.rotation.z = -t * 0.08
    }

    if (ring3Ref.current) {
      const mat = ring3Ref.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.2 + bandAmp.treble * 1.8
      mat.opacity = 0.3 + bandAmp.treble * 0.4
      ring3Ref.current.rotation.z = t * 0.12
    }
  })

  return (
    <group>
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <circleGeometry args={[14, 64]} />
        <meshStandardMaterial
          map={gridTexture}
          color="#0a0a1a"
          emissive="#0a0a2a"
          emissiveIntensity={0.08}
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>

      <gridHelper
        ref={gridRef}
        args={[28, 28, '#1a1a3a', '#0f0f2a']}
        position={[0, 0, 0]}
      />

      <mesh ref={ring1Ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[11.8, 12.3, 128]} />
        <meshStandardMaterial
          color="#4400ff"
          emissive="#4400ff"
          emissiveIntensity={0.4}
          transparent
          opacity={0.5}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}>
        <ringGeometry args={[7.8, 8.2, 128]} />
        <meshStandardMaterial
          color="#00ffaa"
          emissive="#00ffaa"
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh ref={ring3Ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[3.8, 4.1, 128]} />
        <meshStandardMaterial
          color="#ff0066"
          emissive="#ff0066"
          emissiveIntensity={0.2}
          transparent
          opacity={0.3}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}
