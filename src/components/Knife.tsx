import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface KnifeProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
}

export default function Knife({ position = [0, 0, 0], rotation = [0, 0, 0] }: KnifeProps) {
  const groupRef = useRef<THREE.Group>(null)

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {/* Blade */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[0.06, 1.2, 0.008]} />
        <meshStandardMaterial
          color="#e8e8e8"
          metalness={0.95}
          roughness={0.05}
          envMapIntensity={2}
        />
      </mesh>
      {/* Blade edge taper */}
      <mesh position={[0, 0.1, 0]}>
        <coneGeometry args={[0.03, 0.15, 4]} />
        <meshStandardMaterial color="#d0d0d0" metalness={0.95} roughness={0.05} />
      </mesh>
      {/* Handle */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.045, 0.04, 0.55, 12]} />
        <meshStandardMaterial color="#8B4A6B" roughness={0.4} metalness={0.1} />
      </mesh>
      {/* Handle guard */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[0.14, 0.04, 0.04]} />
        <meshStandardMaterial color="#C49A6C" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Blade shine */}
      <pointLight position={[0.1, 0.6, 0.05]} color="#ffffff" intensity={1.5} distance={0.8} />
    </group>
  )
}
