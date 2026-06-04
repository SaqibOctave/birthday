import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function HeartShape(size = 0.15) {
  const shape = new THREE.Shape()
  const x = 0, y = 0
  shape.moveTo(x, y + size)
  shape.bezierCurveTo(x + size, y + size * 1.4, x + size * 2, y + size * 0.8, x, y - size * 0.5)
  shape.bezierCurveTo(x - size * 2, y + size * 0.8, x - size, y + size * 1.4, x, y + size)
  return shape
}

export default function FloatingHearts({ count = 12, active = false }: { count?: number; active?: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  const heartData = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * 8,
      y: Math.random() * 4 - 1,
      z: (Math.random() - 0.5) * 4,
      speed: 0.3 + Math.random() * 0.5,
      phase: (i / count) * Math.PI * 2,
      scale: 0.5 + Math.random() * 1,
      color: ['#ff6b95', '#ffb7c5', '#ff9ab5', '#e75480', '#ff69b4'][Math.floor(Math.random() * 5)],
    }))
  }, [count])

  const heartGeometry = useMemo(() => {
    const shape = HeartShape(0.12)
    return new THREE.ShapeGeometry(shape)
  }, [])

  useFrame(({ clock }) => {
    if (!groupRef.current || !active) return
    const t = clock.getElapsedTime()
    groupRef.current.children.forEach((child, i) => {
      const d = heartData[i]
      child.position.y = d.y + Math.sin(t * d.speed + d.phase) * 0.4 + t * 0.1
      child.rotation.z = Math.sin(t * 0.5 + d.phase) * 0.2
      if (child.position.y > 5) child.position.y = -2
    })
  })

  if (!active) return null

  return (
    <group ref={groupRef}>
      {heartData.map((d, i) => (
        <mesh
          key={i}
          geometry={heartGeometry}
          position={[d.x, d.y, d.z]}
          scale={[d.scale, d.scale, d.scale]}
        >
          <meshStandardMaterial
            color={d.color}
            emissive={d.color}
            emissiveIntensity={0.5}
            transparent
            opacity={0.85}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}
