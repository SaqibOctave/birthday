import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface BalloonProps {
  position: [number, number, number]
  color: string
  phase?: number
  speed?: number
}

export default function Balloon({ position, color, phase = 0, speed = 1 }: BalloonProps) {
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime() * speed
    groupRef.current.position.y = position[1] + Math.sin(t + phase) * 0.3
    groupRef.current.rotation.z = Math.sin(t * 0.7 + phase) * 0.08
  })

  return (
    <group ref={groupRef} position={position}>
      {/* Balloon body */}
      <mesh>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.1}
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
      {/* Balloon knot */}
      <mesh position={[0, -0.23, 0]}>
        <coneGeometry args={[0.03, 0.07, 6]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
      {/* String */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.75, 4]} />
        <meshStandardMaterial color="#ccc" transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

export function BalloonCluster({ active = false }: { active?: boolean }) {
  const balloonConfigs = [
    { pos: [-3.5, 2, -1] as [number, number, number], color: '#ffb7c5', phase: 0 },
    { pos: [-2.5, 3, -0.5] as [number, number, number], color: '#c8a2c8', phase: 1.2 },
    { pos: [-4, 3.5, 0] as [number, number, number], color: '#ff9ab5', phase: 2.4 },
    { pos: [3.5, 2, -1] as [number, number, number], color: '#b76e79', phase: 0.8 },
    { pos: [2.5, 3, -0.5] as [number, number, number], color: '#e8c0d8', phase: 2.0 },
    { pos: [4, 3.5, 0] as [number, number, number], color: '#d4a0c8', phase: 3.2 },
    { pos: [0, 4, -2] as [number, number, number], color: '#ffcce0', phase: 1.5 },
  ]

  if (!active) return null

  return (
    <>
      {balloonConfigs.map((b, i) => (
        <Balloon key={i} position={b.pos} color={b.color} phase={b.phase} speed={0.6 + i * 0.1} />
      ))}
    </>
  )
}
