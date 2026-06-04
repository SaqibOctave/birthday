import { Suspense, useState, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import BirthdayCake from '../components/BirthdayCake'
import ParticleField from '../components/ParticleField'
import Fireworks from '../components/Fireworks'
import FloatingHearts from '../components/FloatingHearts'
import Confetti from '../components/Confetti'
import { BalloonCluster } from '../components/Balloon'
import Knife from '../components/Knife'

function AnimatedKnife({ cutting }: { cutting: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const progress = useRef(0)

  useFrame(() => {
    if (!groupRef.current) return
    if (cutting) {
      progress.current = Math.min(progress.current + 0.03, 1)
    }
    const ease = progress.current * progress.current * (3 - 2 * progress.current)
    // Start top-right, sweep down through the cake center
    groupRef.current.position.x = 2.2 - ease * 2.2
    groupRef.current.position.y = 2.5 - ease * 1.8
    groupRef.current.position.z = 0.5
    groupRef.current.rotation.z = -Math.PI / 6 + ease * 0.3
  })

  return (
    <group ref={groupRef} position={[2.2, 2.5, 0.5]}>
      <Knife />
    </group>
  )
}

interface CakeCuttingSceneProps {
  onNext: () => void
}

function speakBirthdayWish() {
  if (!window.speechSynthesis) return

  // Cancel anything already speaking
  window.speechSynthesis.cancel()

  const lines = [
    'Happy Birthday Maiza!',
    'Happy Birthday to you!',
    'Happy Birthday dear Maiza!',
    'Happy Birthday to you!',
    'May all your dreams come true.',
    'We love you so much, Maiza!',
  ]

  const speak = (text: string, delay: number) => {
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.88
      utterance.pitch = 1.15
      utterance.volume = 1

      // Pick a pleasant female voice if available
      const voices = window.speechSynthesis.getVoices()
      const preferred = voices.find(
        (v) =>
          v.lang.startsWith('en') &&
          (v.name.toLowerCase().includes('female') ||
            v.name.toLowerCase().includes('samantha') ||
            v.name.toLowerCase().includes('karen') ||
            v.name.toLowerCase().includes('victoria') ||
            v.name.toLowerCase().includes('zira'))
      )
      if (preferred) utterance.voice = preferred

      window.speechSynthesis.speak(utterance)
    }, delay)
  }

  // Stagger each line so it sounds like a song
  speak(lines[0], 100)
  speak(lines[1], 1400)
  speak(lines[2], 2700)
  speak(lines[3], 4100)
  speak(lines[4], 5500)
  speak(lines[5], 7000)
}

export default function CakeCuttingScene({ onNext }: CakeCuttingSceneProps) {
  const [cutting, setCutting] = useState(false)
  const [isCut, setIsCut] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)

  const handleCutClick = () => {
    if (cutting || isCut) return
    setCutting(true)

    // After knife animation (~1s), split the cake
    setTimeout(() => {
      setIsCut(true)
    }, 900)

    // Show celebration after cake splits, then start singing
    setTimeout(() => {
      setShowCelebration(true)
      speakBirthdayWish()
    }, 2200)
  }

  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #1a0828 0%, #0a0612 70%)' }}
    >
      <Canvas
        camera={{ position: [0, 1, 5.5], fov: 50 }}
        style={{ position: 'absolute', inset: 0 }}
        shadows
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} color="#ffb7c5" />
          <pointLight position={[0, 5, 3]} intensity={3} color="#ffb7c5" castShadow />
          <pointLight position={[-4, 3, -2]} intensity={1.5} color="#c8a2c8" />
          <pointLight position={[4, 2, -1]} intensity={1} color="#ffe0f0" />

          <ParticleField count={200} spread={20} size={0.05} />
          <BirthdayCake isCut={isCut} />
          <AnimatedKnife cutting={cutting} />

          <Fireworks active={showCelebration} />
          <FloatingHearts active={showCelebration} />
          <Confetti active={showCelebration} />
          <BalloonCluster active={showCelebration} />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 1.8}
            minPolarAngle={Math.PI / 4}
          />
        </Suspense>
      </Canvas>

      {/* UI overlay */}
      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-between py-10 px-6">

        {/* Top heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2
            className="font-playfair text-2xl md:text-4xl font-bold glow-text"
            style={{ color: '#ffb7c5' }}
          >
            It's Time to Cut the Cake! 🎂
          </h2>
          <p
            className="font-cormorant text-base md:text-lg mt-2"
            style={{ color: 'rgba(200,162,200,0.8)' }}
          >
            Maiza, this one is all for you
          </p>
        </motion.div>

        {/* Bottom area: cut button OR celebration */}
        <div className="text-center">
          <AnimatePresence mode="wait">
            {!isCut && (
              <motion.div
                key="cut-btn"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.button
                  onClick={handleCutClick}
                  disabled={cutting}
                  whileHover={!cutting ? { scale: 1.06 } : {}}
                  whileTap={!cutting ? { scale: 0.94 } : {}}
                  animate={cutting ? {} : {
                    boxShadow: [
                      '0 0 20px rgba(183,110,121,0.5), 0 0 40px rgba(107,63,160,0.3)',
                      '0 0 35px rgba(255,183,197,0.8), 0 0 70px rgba(183,110,121,0.5)',
                      '0 0 20px rgba(183,110,121,0.5), 0 0 40px rgba(107,63,160,0.3)',
                    ],
                  }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="pointer-events-auto font-playfair text-lg md:text-xl px-20 py-5 rounded-md cursor-pointer relative overflow-hidden"
                  style={{
                    background: cutting
                      ? 'linear-gradient(135deg, rgba(120,80,100,0.7), rgba(80,50,120,0.7))'
                      : 'linear-gradient(135deg, rgba(183,110,121,0.95), rgba(107,63,160,0.95))',
                    border: '1px solid rgba(255,183,197,0.5)',
                    color: '#fff',
                    transition: 'background 0.4s',
                  }}
                >
                  {cutting ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        className="inline-block"
                      >
                        🔪
                      </motion.span>
                      Cutting...
                    </span>
                  ) : (
                    '🔪 Cut the Cake!'
                  )}
                </motion.button>
                <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="font-cormorant text-sm mt-3"
                  style={{ color: 'rgba(200,162,200,0.6)' }}
                >
                  Tap to slice ✨
                </motion.p>
              </motion.div>
            )}

            {showCelebration && (
              <motion.div
                key="celebration"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="text-center"
              >
                <motion.h2
                  className="font-dancing text-4xl md:text-6xl font-bold glow-text mb-6"
                  style={{ color: '#ffb7c5' }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  Happy Birthday Maiza! ❤️
                </motion.h2>
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  onClick={onNext}
                  className="pointer-events-auto font-playfair text-base md:text-lg px-10 py-4 rounded-full cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, rgba(183,110,121,0.9), rgba(107,63,160,0.9))',
                    border: '1px solid rgba(255,183,197,0.5)',
                    color: '#fff',
                    boxShadow: '0 0 30px rgba(183,110,121,0.5)',
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Continue the Story ✨
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
