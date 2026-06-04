import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticleFieldProps {
  count?: number
  colors?: string[]
  spread?: number
  speed?: number
  size?: number
}

export default function ParticleField({
  count = 300,
  colors = ['#ffb7c5', '#c8a2c8', '#b76e79', '#ffffff', '#e8d5f5'],
  spread = 15,
  speed = 0.2,
  size = 0.08,
}: ParticleFieldProps) {
  const mesh = useRef<THREE.Points>(null)

  const [positions, colorArray] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colorArray = new Float32Array(count * 3)
    const threeColors = colors.map((c) => new THREE.Color(c))

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * spread
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread

      const c = threeColors[Math.floor(Math.random() * threeColors.length)]
      colorArray[i * 3] = c.r
      colorArray[i * 3 + 1] = c.g
      colorArray[i * 3 + 2] = c.b
    }
    return [positions, colorArray]
  }, [count, colors, spread])

  const offsets = useMemo(() => {
    return new Float32Array(count).map(() => Math.random() * Math.PI * 2)
  }, [count])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime() * speed
    const pos = mesh.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 1] = positions[i * 3 + 1] + Math.sin(t + offsets[i]) * 0.3
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
    mesh.current.rotation.y = t * 0.05
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colorArray, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
