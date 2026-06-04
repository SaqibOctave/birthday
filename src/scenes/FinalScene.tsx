import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { motion } from 'framer-motion'
import * as THREE from 'three'
import ParticleField from '../components/ParticleField'
import StarField from '../components/StarField'
import Fireworks from '../components/Fireworks'

function HeartParticles({ count = 1200 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const heartColors = [
      new THREE.Color('#ffb7c5'),
      new THREE.Color('#ff6b95'),
      new THREE.Color('#c8a2c8'),
      new THREE.Color('#ff9ab5'),
      new THREE.Color('#ffffff'),
    ]

    for (let i = 0; i < count; i++) {
      // Heart parametric equation
      const t = (i / count) * Math.PI * 2
      const scale = 3.5
      const noise = (Math.random() - 0.5) * 0.3

      const x = scale * (16 * Math.pow(Math.sin(t), 3)) / 16 + noise
      const y = scale * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16 + noise
      const z = (Math.random() - 0.5) * 0.6

      pos[i * 3] = x
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = z

      const c = heartColors[Math.floor(Math.random() * heartColors.length)]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }
    return { pos, colors }
  }, [count])

  const phases = useMemo(() => new Float32Array(count).map(() => Math.random() * Math.PI * 2), [count])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    const posAttr = mesh.current.geometry.attributes.position.array as Float32Array

    for (let i = 0; i < count; i++) {
      const pulse = 1 + Math.sin(t * 1.2 + phases[i]) * 0.04
      posAttr[i * 3] = positions.pos[i * 3] * pulse
      posAttr[i * 3 + 1] = positions.pos[i * 3 + 1] * pulse
      posAttr[i * 3 + 2] = positions.pos[i * 3 + 2]
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
    mesh.current.rotation.y = Math.sin(t * 0.15) * 0.1
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions.pos, 3]} />
        <bufferAttribute attach="attributes-color" args={[positions.colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

export default function FinalScene() {
  return (
    <div
      className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at center, #0f0525 0%, #050210 70%)' }}
    >
      <Canvas
        camera={{ position: [0, 0.5, 10], fov: 55 }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.1} />
          <pointLight position={[0, 0, 5]} color="#ff6b95" intensity={3} />
          <StarField count={800} />
          <HeartParticles count={1200} />
          <Fireworks active={true} />
          <ParticleField count={150} spread={25} size={0.04} speed={0.08} />
        </Suspense>
      </Canvas>

      {/* Text overlay */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          <motion.h1
            className="font-dancing font-bold glow-text mb-6"
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 6rem)',
              color: '#ffb7c5',
              textShadow: '0 0 40px rgba(255,107,149,0.9), 0 0 80px rgba(183,110,121,0.7), 0 0 120px rgba(107,63,160,0.5)',
              lineHeight: 1.2,
            }}
            animate={{ textShadow: [
              '0 0 40px rgba(255,107,149,0.9), 0 0 80px rgba(183,110,121,0.7)',
              '0 0 60px rgba(255,107,149,1), 0 0 120px rgba(183,110,121,0.9)',
              '0 0 40px rgba(255,107,149,0.9), 0 0 80px rgba(183,110,121,0.7)',
            ]}}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            Happy Birthday<br />
            <span style={{ color: '#ff9ab5' }}>Maiza</span> ❤️
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="mx-auto mb-8"
            style={{
              height: '1px',
              maxWidth: '400px',
              background: 'linear-gradient(90deg, transparent, rgba(255,183,197,0.8), transparent)',
            }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="font-cormorant text-lg md:text-2xl leading-relaxed mb-4"
            style={{ color: 'rgba(255,210,225,0.9)' }}
          >
            Thank you for being part of my life
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="font-playfair text-xl md:text-3xl font-bold italic"
            style={{ color: 'rgba(200,162,200,0.95)' }}
          >
            for 8 beautiful years.
          </motion.p>

          {/* Floating emoji ring */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="flex justify-center gap-4 mt-10 flex-wrap"
          >
            {['🌸', '✨', '💕', '🎂', '🌙', '❤️', '🎊', '💫', '🌹'].map((emoji, i) => (
              <motion.span
                key={i}
                className="text-2xl"
                animate={{ y: [0, -12, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 2 + i * 0.2,
                  delay: i * 0.15,
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>

          {/* Final message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1.5 }}
            className="mt-12 glass rounded-3xl p-6 md:p-8"
            style={{
              border: '1px solid rgba(255,107,149,0.2)',
              background: 'rgba(37,5,53,0.5)',
            }}
          >
            <p
              className="font-dancing text-xl md:text-2xl"
              style={{ color: '#ffcce0' }}
            >
              "Eight years ago, a beautiful friendship began.<br />
              Today, I celebrate you — the extraordinary person you are<br />
              and all the wonderful things you are yet to become."
            </p>
            <p
              className="font-cormorant text-base mt-4"
              style={{ color: 'rgba(200,162,200,0.7)' }}
            >
              — With all my heart, always ❤️
            </p>
          </motion.div>

          {/* Scroll back button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="mt-10 font-cormorant text-base px-8 py-3 rounded-full cursor-pointer"
            style={{
              border: '1px solid rgba(255,183,197,0.3)',
              color: 'rgba(255,183,197,0.8)',
              background: 'rgba(255,183,197,0.05)',
            }}
          >
            ↑ Relive the Journey
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
