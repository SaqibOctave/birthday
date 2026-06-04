import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface GlowingHeart3DProps {
  onClick?: () => void
  scale?: number
}

export default function GlowingHeart3D({ onClick, scale = 1 }: GlowingHeart3DProps) {
  const groupRef = useRef<THREE.Group>(null)
  const glowRef = useRef<THREE.Mesh>(null)

  const heartShape = useMemo(() => {
    const shape = new THREE.Shape()
    const s = 0.8
    shape.moveTo(0, s * 0.25)
    shape.bezierCurveTo(0, s * 0.75, -s * 0.9, s * 0.8, -s * 0.9, s * 0.2)
    shape.bezierCurveTo(-s * 0.9, -s * 0.3, -s * 0.4, -s * 0.6, 0, -s * 0.9)
    shape.bezierCurveTo(s * 0.4, -s * 0.6, s * 0.9, -s * 0.3, s * 0.9, s * 0.2)
    shape.bezierCurveTo(s * 0.9, s * 0.8, 0, s * 0.75, 0, s * 0.25)
    return shape
  }, [])

  const extrudeSettings = useMemo(() => ({
    steps: 2,
    depth: 0.35,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.08,
    bevelOffset: 0,
    bevelSegments: 8,
  }), [])

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    const pulse = 1 + Math.sin(t * 1.5) * 0.05
    groupRef.current.scale.setScalar(scale * pulse)
    groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.3
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.2

    if (glowRef.current) {
      const mat = glowRef.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 0.8 + Math.sin(t * 2) * 0.3
    }
  })

  return (
    <group
      ref={groupRef}
      onClick={onClick}
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'default'}
    >
      {/* Core heart */}
      <mesh ref={glowRef} position={[-0.0, -0.1, -0.175]}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <meshStandardMaterial
          color="#e8325a"
          emissive="#ff1744"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>

      {/* Outer glow shell */}
      <mesh position={[-0.0, -0.1, -0.175]} scale={[1.05, 1.05, 1.05]}>
        <extrudeGeometry args={[heartShape, extrudeSettings]} />
        <meshStandardMaterial
          color="#ff6b95"
          emissive="#ff6b95"
          emissiveIntensity={0.4}
          transparent
          opacity={0.3}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Point light inside */}
      <pointLight color="#ff4080" intensity={3} distance={4} />
      <pointLight color="#ff9ab5" intensity={1.5} distance={6} position={[0, 0, 1]} />
    </group>
  )
}
