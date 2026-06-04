import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Confetti({ count = 150, active = false }: { count?: number; active?: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  const confettiData = useMemo(() => {
    const colors = ['#ffb7c5', '#c8a2c8', '#ffe066', '#b76e79', '#a8d8ea', '#98fb98', '#ffd700']
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 10,
      y: 5 + Math.random() * 5,
      z: (Math.random() - 0.5) * 5,
      vx: (Math.random() - 0.5) * 0.02,
      vy: -(0.02 + Math.random() * 0.03),
      vz: (Math.random() - 0.5) * 0.01,
      rx: Math.random() * Math.PI,
      ry: Math.random() * Math.PI,
      rz: Math.random() * Math.PI,
      phase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      wide: Math.random() > 0.5,
    }))
  }, [count])

  const positionRef = useRef(confettiData.map((d) => ({ x: d.x, y: d.y, z: d.z })))

  useFrame(({ clock }) => {
    if (!groupRef.current || !active) return
    const t = clock.getElapsedTime()
    groupRef.current.children.forEach((child, i) => {
      const d = confettiData[i]
      const p = positionRef.current[i]
      p.x += d.vx + Math.sin(t + d.phase) * 0.003
      p.y += d.vy
      p.z += d.vz
      if (p.y < -4) {
        p.y = 6
        p.x = (Math.random() - 0.5) * 10
      }
      child.position.set(p.x, p.y, p.z)
      child.rotation.x = t * d.rx
      child.rotation.y = t * d.ry
      child.rotation.z = t * d.rz
    })
  })

  if (!active) return null

  return (
    <group ref={groupRef}>
      {confettiData.map((d, i) => (
        <mesh key={i} position={[d.x, d.y, d.z]}>
          <planeGeometry args={d.wide ? [0.12, 0.05] : [0.06, 0.1]} />
          <meshBasicMaterial color={d.color} side={THREE.DoubleSide} transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  )
}
