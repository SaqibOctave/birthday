import { useState, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LandingScene from './scenes/LandingScene'
import CakeCuttingScene from './scenes/CakeCuttingScene'
import BirthdayRevealScene from './scenes/BirthdayRevealScene'
import MemoryJourneyScene from './scenes/MemoryJourneyScene'
import HeartMessageScene from './scenes/HeartMessageScene'
import FinalScene from './scenes/FinalScene'

type Scene = 'landing' | 'cutting' | 'reveal' | 'memory' | 'heart' | 'final'

const sceneOrder: Scene[] = ['landing', 'cutting', 'reveal', 'memory', 'heart', 'final']
const sceneLabels: Record<Scene, string> = {
  landing: '✨ Welcome',
  cutting: '🎂 Cut the Cake',
  reveal: '🎊 The Reveal',
  memory: '💕 Our Journey',
  heart: '❤️ From the Heart',
  final: '🌙 Always & Forever',
}

const pageVariants = {
  initial: { opacity: 0, scale: 0.97 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.03 },
}

export default function App() {
  const [scene, setScene] = useState<Scene>('landing')
  const [showNav, setShowNav] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const goToNext = () => {
    const idx = sceneOrder.indexOf(scene)
    if (idx < sceneOrder.length - 1) {
      setScene(sceneOrder[idx + 1])
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const goToScene = (s: Scene) => {
    setScene(s)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Show nav after landing
  useEffect(() => {
    setShowNav(scene !== 'landing')
  }, [scene])

  // Start ambient music on cutting scene
  useEffect(() => {
    if (scene === 'cutting' && audioRef.current) {
      audioRef.current.volume = 0.3
      audioRef.current.play().catch(() => {})
    }
  }, [scene])

  const currentIdx = sceneOrder.indexOf(scene)

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Ambient audio - using a simple oscillating tone via Web Audio as fallback */}
      <audio ref={audioRef} loop preload="none">
        {/* User can add their own audio file here */}
      </audio>

      {/* Navigation dots */}
      <AnimatePresence>
        {showNav && (
          <motion.nav
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3"
          >
            {sceneOrder.slice(1).map((s, i) => {
              const idx = i + 1
              const isActive = scene === s
              const isPast = currentIdx > idx
              return (
                <button
                  key={s}
                  onClick={() => goToScene(s)}
                  title={sceneLabels[s]}
                  className="group relative flex items-center justify-end cursor-pointer"
                  style={{ background: 'none', border: 'none', padding: 0 }}
                >
                  {/* Label tooltip */}
                  <span
                    className="absolute right-8 font-cormorant text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                    style={{ color: 'rgba(255,183,197,0.9)' }}
                  >
                    {sceneLabels[s]}
                  </span>
                  {/* Dot */}
                  <div
                    className="w-3 h-3 rounded-full transition-all duration-300"
                    style={{
                      background: isActive
                        ? '#ffb7c5'
                        : isPast
                        ? 'rgba(183,110,121,0.6)'
                        : 'rgba(255,255,255,0.2)',
                      boxShadow: isActive ? '0 0 12px #ffb7c5, 0 0 24px rgba(183,110,121,0.6)' : 'none',
                      transform: isActive ? 'scale(1.4)' : 'scale(1)',
                    }}
                  />
                </button>
              )
            })}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Scene progress bar */}
      <AnimatePresence>
        {showNav && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="fixed top-0 left-0 right-0 z-50 h-0.5"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,183,197,0.3))',
              transformOrigin: 'left',
            }}
          >
            <motion.div
              className="h-full"
              style={{
                background: 'linear-gradient(90deg, #b76e79, #c8a2c8)',
                width: `${(currentIdx / (sceneOrder.length - 1)) * 100}%`,
                transition: 'width 0.6s ease',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene renderer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scene}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          {scene === 'landing' && <LandingScene onNext={goToNext} />}
          {scene === 'cutting' && <CakeCuttingScene onNext={goToNext} />}
          {scene === 'reveal' && <BirthdayRevealScene onNext={goToNext} />}
          {scene === 'memory' && <MemoryJourneyScene onNext={goToNext} />}
          {scene === 'heart' && <HeartMessageScene onNext={goToNext} />}
          {scene === 'final' && <FinalScene />}
        </motion.div>
      </AnimatePresence>

      {/* Global ambient particles (subtle, always present) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 3,
              height: 3,
              left: `${(i / 15) * 100}%`,
              bottom: '-10px',
              background: i % 2 === 0 ? '#ffb7c5' : '#c8a2c8',
              opacity: 0.4,
            }}
            animate={{
              y: [0, -(window.innerHeight + 20)],
              x: [0, (Math.random() - 0.5) * 100],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 6 + i * 0.7,
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    </div>
  )
}
