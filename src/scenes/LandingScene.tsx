import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { motion } from 'framer-motion'
import BirthdayCake from '../components/BirthdayCake'
import ParticleField from '../components/ParticleField'

interface LandingSceneProps {
  onNext: () => void
}

export default function LandingScene({ onNext }: LandingSceneProps) {
  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ background: 'radial-gradient(ellipse at center, #1a0828 0%, #0a0612 70%)' }}>
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0.5, 5], fov: 50 }}
        style={{ position: 'absolute', inset: 0 }}
        shadows
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} color="#c8a2c8" />
          <pointLight position={[3, 5, 3]} intensity={2} color="#ffb7c5" castShadow />
          <pointLight position={[-3, 3, -2]} intensity={1} color="#c8a2c8" />
          <ParticleField count={400} spread={18} size={0.06} />
          <BirthdayCake />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 1.8}
            minPolarAngle={Math.PI / 3}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Suspense>
      </Canvas>

      {/* Overlay text */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
          className="text-center px-6"
        >
          <h1
            className="font-playfair text-4xl md:text-6xl font-bold mb-4 glow-text"
            style={{ color: '#ffb7c5' }}
          >
            A Special Surprise Awaits You, Maiza
            <span className="ml-2" style={{ color: '#ff6b95' }}>❤️</span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="font-cormorant text-lg md:text-xl mb-10"
            style={{ color: 'rgba(200,162,200,0.9)' }}
          >
            Click the button below to begin your birthday experience
          </motion.p>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="pointer-events-auto font-playfair text-base md:text-lg px-10 py-4 rounded-full cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, rgba(183,110,121,0.8), rgba(107,63,160,0.8))',
              border: '1px solid rgba(255,183,197,0.4)',
              color: '#fff',
              boxShadow: '0 0 30px rgba(183,110,121,0.5), 0 0 60px rgba(107,63,160,0.3)',
              backdropFilter: 'blur(10px)',
            }}
          >
            ✨ Begin the Journey
          </motion.button>
        </motion.div>
      </div>

      {/* Top vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10,6,18,0.7) 100%)',
        }}
      />
    </div>
  )
}
