import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface BirthdayCakeProps {
  isCut?: boolean
  onCutComplete?: () => void
}

function Candle({ position, lit }: { position: [number, number, number]; lit: boolean }) {
  const flameRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (flameRef.current && lit) {
      const t = clock.getElapsedTime()
      flameRef.current.scale.y = 1 + Math.sin(t * 8) * 0.15
      flameRef.current.scale.x = 1 + Math.sin(t * 12) * 0.1
    }
  })

  return (
    <group position={position}>
      {/* Candle body */}
      <mesh>
        <cylinderGeometry args={[0.04, 0.04, 0.35, 8]} />
        <meshStandardMaterial color="#f8e8f0" emissive="#e8c8d8" emissiveIntensity={0.2} />
      </mesh>
      {/* Wick */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.06, 4]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      {/* Flame */}
      {lit && (
        <>
          <mesh ref={flameRef} position={[0, 0.28, 0]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial
              color="#ff9f40"
              emissive="#ff6b00"
              emissiveIntensity={3}
              transparent
              opacity={0.9}
            />
          </mesh>
          <pointLight position={[0, 0.35, 0]} color="#ff9f40" intensity={0.8} distance={1.5} />
        </>
      )}
    </group>
  )
}

export default function BirthdayCake({ isCut = false, onCutComplete }: BirthdayCakeProps) {
  const groupRef = useRef<THREE.Group>(null)
  const leftHalfRef = useRef<THREE.Group>(null)
  const rightHalfRef = useRef<THREE.Group>(null)
  const [cutProgress, setCutProgress] = useState(0)

  useFrame(({ clock }) => {
    if (groupRef.current && !isCut) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.3) * 0.05
    }
    if (isCut && leftHalfRef.current && rightHalfRef.current) {
      setCutProgress((p) => {
        const next = Math.min(p + 0.02, 1)
        return next
      })
      const ease = cutProgress * cutProgress * (3 - 2 * cutProgress)
      leftHalfRef.current.position.x = -ease * 0.6
      rightHalfRef.current.position.x = ease * 0.6
      leftHalfRef.current.rotation.z = ease * 0.1
      rightHalfRef.current.rotation.z = -ease * 0.1
      if (cutProgress >= 0.99 && onCutComplete) onCutComplete()
    }
  })

  const cakeColor = '#f4a7b9'
  const frostingColor = '#fff0f5'
  const layerColor = '#e8769a'

  return (
    <group ref={groupRef}>
      {/* Plate */}
      <mesh position={[0, -0.62, 0]} receiveShadow>
        <cylinderGeometry args={[1.1, 1.0, 0.06, 32]} />
        <meshStandardMaterial color="#fff8fb" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Left half */}
      <group ref={leftHalfRef}>
        {/* Bottom tier */}
        <mesh position={[-0.001, -0.3, 0]} castShadow>
          <cylinderGeometry args={[0.85, 0.85, 0.5, 32, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color={cakeColor} roughness={0.7} />
        </mesh>
        {/* Frosting bottom */}
        <mesh position={[-0.001, -0.04, 0]}>
          <cylinderGeometry args={[0.87, 0.87, 0.04, 32, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color={frostingColor} roughness={0.5} />
        </mesh>
        {/* Middle layer */}
        <mesh position={[-0.001, -0.04, 0]}>
          <cylinderGeometry args={[0.87, 0.87, 0.02, 32, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color={layerColor} roughness={0.6} />
        </mesh>
        {/* Top tier */}
        <mesh position={[-0.001, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.6, 0.6, 0.5, 32, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color={cakeColor} roughness={0.7} />
        </mesh>
        {/* Top frosting */}
        <mesh position={[-0.001, 0.56, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.04, 32, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color={frostingColor} roughness={0.5} />
        </mesh>
        {/* Cut face cap bottom */}
        <mesh position={[0, -0.3, 0]} rotation={[0, 0, 0]}>
          <planeGeometry args={[1.7, 0.5]} />
          <meshStandardMaterial color="#f9d0de" roughness={0.8} side={THREE.FrontSide} />
        </mesh>
        {/* Cut face cap top */}
        <mesh position={[0, 0.3, 0]}>
          <planeGeometry args={[1.2, 0.5]} />
          <meshStandardMaterial color="#f9d0de" roughness={0.8} side={THREE.FrontSide} />
        </mesh>
      </group>

      {/* Right half */}
      <group ref={rightHalfRef}>
        <mesh position={[0.001, -0.3, 0]} castShadow>
          <cylinderGeometry args={[0.85, 0.85, 0.5, 32, 1, false, Math.PI, Math.PI]} />
          <meshStandardMaterial color={cakeColor} roughness={0.7} />
        </mesh>
        <mesh position={[0.001, -0.04, 0]}>
          <cylinderGeometry args={[0.87, 0.87, 0.04, 32, 1, false, Math.PI, Math.PI]} />
          <meshStandardMaterial color={frostingColor} roughness={0.5} />
        </mesh>
        <mesh position={[0.001, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.6, 0.6, 0.5, 32, 1, false, Math.PI, Math.PI]} />
          <meshStandardMaterial color={cakeColor} roughness={0.7} />
        </mesh>
        <mesh position={[0.001, 0.56, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.04, 32, 1, false, Math.PI, Math.PI]} />
          <meshStandardMaterial color={frostingColor} roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.3, 0]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.7, 0.5]} />
          <meshStandardMaterial color="#f9d0de" roughness={0.8} side={THREE.FrontSide} />
        </mesh>
        <mesh position={[0, 0.3, 0]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.2, 0.5]} />
          <meshStandardMaterial color="#f9d0de" roughness={0.8} side={THREE.FrontSide} />
        </mesh>
      </group>

      {/* Decorative drips (always visible) */}
      {[-0.4, -0.1, 0.2, 0.5].map((x, i) => (
        <mesh key={i} position={[x, -0.08, 0.82]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#ff9ab5" roughness={0.4} />
        </mesh>
      ))}

      {/* Candles */}
      {[
        [-0.3, 0.58, 0.1],
        [0, 0.58, 0.2],
        [0.3, 0.58, 0.1],
        [-0.15, 0.58, -0.15],
        [0.15, 0.58, -0.15],
      ].map((pos, i) => (
        <Candle key={i} position={pos as [number, number, number]} lit={isCut} />
      ))}

      {/* "8" text on cake */}
      <mesh position={[0, 0.62, 0.61]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#ff6b95" emissive="#ff6b95" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}
