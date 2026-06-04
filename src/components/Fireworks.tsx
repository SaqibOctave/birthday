import { useRef, useMemo, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface Burst {
  id: number
  origin: THREE.Vector3
  color: THREE.Color
  startTime: number
  particles: Float32Array
  velocities: Float32Array
}

export default function Fireworks({ active = false }: { active?: boolean }) {
  const burstCount = 8
  const particlesPerBurst = 80
  const pointsRef = useRef<THREE.Points>(null)
  const [bursts, setBursts] = useState<Burst[]>([])
  const nextId = useRef(0)
  const lastBurst = useRef(0)

  const colors = ['#ffb7c5', '#c8a2c8', '#ffe066', '#b76e79', '#ffffff', '#a8d8ea', '#ffd6e7']

  useEffect(() => {
    if (!active) setBursts([])
  }, [active])

  const totalParticles = burstCount * particlesPerBurst
  const allPositions = useMemo(() => new Float32Array(totalParticles * 3), [totalParticles])
  const allColors = useMemo(() => new Float32Array(totalParticles * 3).fill(1), [totalParticles])

  useFrame(({ clock }) => {
    if (!active) return
    const now = clock.getElapsedTime()

    if (now - lastBurst.current > 0.6) {
      lastBurst.current = now
      const color = new THREE.Color(colors[Math.floor(Math.random() * colors.length)])
      const particles = new Float32Array(particlesPerBurst * 3)
      const velocities = new Float32Array(particlesPerBurst * 3)
      const origin = new THREE.Vector3(
        (Math.random() - 0.5) * 8,
        Math.random() * 4 + 1,
        (Math.random() - 0.5) * 4
      )
      for (let i = 0; i < particlesPerBurst; i++) {
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const speed = 1.5 + Math.random() * 2
        velocities[i * 3] = Math.sin(phi) * Math.cos(theta) * speed
        velocities[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * speed
        velocities[i * 3 + 2] = Math.cos(phi) * speed
        particles[i * 3] = origin.x
        particles[i * 3 + 1] = origin.y
        particles[i * 3 + 2] = origin.z
      }
      setBursts((prev) => {
        const updated = [...prev.slice(-burstCount + 1), {
          id: nextId.current++,
          origin,
          color,
          startTime: now,
          particles,
          velocities,
        }]
        return updated
      })
    }

    if (!pointsRef.current) return
    const pos = pointsRef.current.geometry.attributes.position.array as Float32Array
    const col = pointsRef.current.geometry.attributes.color.array as Float32Array

    bursts.forEach((burst, bi) => {
      const age = now - burst.startTime
      const life = 1.5
      const fade = Math.max(0, 1 - age / life)
      const gravity = -2.5

      for (let i = 0; i < particlesPerBurst; i++) {
        const globalIdx = bi * particlesPerBurst + i
        if (globalIdx >= totalParticles) continue
        pos[globalIdx * 3] = burst.particles[i * 3] + burst.velocities[i * 3] * age
        pos[globalIdx * 3 + 1] = burst.particles[i * 3 + 1] + burst.velocities[i * 3 + 1] * age + 0.5 * gravity * age * age
        pos[globalIdx * 3 + 2] = burst.particles[i * 3 + 2] + burst.velocities[i * 3 + 2] * age

        col[globalIdx * 3] = burst.color.r * fade
        col[globalIdx * 3 + 1] = burst.color.g * fade
        col[globalIdx * 3 + 2] = burst.color.b * fade
      }
    })

    pointsRef.current.geometry.attributes.position.needsUpdate = true
    pointsRef.current.geometry.attributes.color.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[allPositions, 3]} />
        <bufferAttribute attach="attributes-color" args={[allColors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
