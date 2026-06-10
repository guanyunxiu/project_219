import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useAudioStore, type CameraMode } from '@/store/useAudioStore'

const CAMERA_CONFIGS: Record<CameraMode, { position: [number, number, number]; target: [number, number, number]; fov: number }> = {
  orbit: { position: [0, 10, 20], target: [0, 2, 0], fov: 50 },
  front: { position: [0, 5, 18], target: [0, 3, 0], fov: 55 },
  topdown: { position: [0, 28, 0.1], target: [0, 0, 0], fov: 60 },
  tracking: { position: [12, 6, 12], target: [0, 3, 0], fov: 50 },
}

export default function CameraController() {
  const { camera } = useThree()
  const currentModeRef = useRef<CameraMode>('orbit')
  const targetPos = useRef(new THREE.Vector3(0, 10, 20))
  const targetLookAt = useRef(new THREE.Vector3(0, 2, 0))
  const currentLookAt = useRef(new THREE.Vector3(0, 2, 0))

  useFrame((state) => {
    const mode = useAudioStore.getState().cameraMode
    const config = CAMERA_CONFIGS[mode]
    const amplitude = useAudioStore.getState().averageAmplitude
    const t = state.clock.elapsedTime

    if (mode !== currentModeRef.current) {
      currentModeRef.current = mode
    }

    let posX = config.position[0]
    let posY = config.position[1]
    let posZ = config.position[2]

    if (mode === 'tracking') {
      const angle = t * 0.2
      posX = Math.cos(angle) * 14
      posZ = Math.sin(angle) * 14
      posY = 5 + Math.sin(t * 0.3) * 2
    }

    if (mode === 'orbit') {
      posY = config.position[1] + amplitude * 2
    }

    if (mode === 'front') {
      posX = Math.sin(t * 0.15) * 2
      posY = config.position[1] + amplitude * 1.5
    }

    targetPos.current.set(posX, posY, posZ)
    targetLookAt.current.set(config.target[0], config.target[1], config.target[2])

    camera.position.lerp(targetPos.current, 0.03)
    currentLookAt.current.lerp(targetLookAt.current, 0.03)
    camera.lookAt(currentLookAt.current)

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, config.fov + amplitude * 8, 0.05)
      camera.updateProjectionMatrix()
    }
  })

  return null
}
