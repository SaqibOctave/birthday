import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, AnimatePresence } from 'framer-motion'
import ParticleField from '../components/ParticleField'
import GlowingHeart3D from '../components/GlowingHeart3D'

const loveLetterParagraphs = [
  'Dear Maiza,',
  'Today is not just your birthday. It is a celebration of the most wonderful person I have known for the last eight years.',
  'Thank you for every smile, every conversation, every memory, and every moment you have shared with me.',
  'Life has changed so much over these years, but one thing that never changed is how special you are to me.',
  'No matter where life takes us, these eight years will always be among the most beautiful chapters of my life.',
  'Happy Birthday, Maiza.',
  'May your life be filled with happiness, success, laughter, and everything your heart desires.',
  '❤️ Forever grateful for you.',
]

interface HeartMessageSceneProps {
  onNext: () => void
}

export default function HeartMessageScene({ onNext }: HeartMessageSceneProps) {
  const [letterOpen, setLetterOpen] = useState(false)

  return (
    <div
      className="relative w-full h-screen overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at center, #250535 0%, #0a0612 70%)' }}
    >
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} color="#ff9ab5" />
          <pointLight position={[3, 3, 3]} intensity={2} color="#ffb7c5" />
          <pointLight position={[-3, -2, 2]} intensity={1} color="#c8a2c8" />
          <ParticleField count={300} spread={16} size={0.05} speed={0.1} />
          <GlowingHeart3D onClick={() => setLetterOpen(true)} scale={1.2} />
        </Suspense>
      </Canvas>

      {/* Instruction */}
      <AnimatePresence>
        {!letterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-12 left-0 right-0 text-center pointer-events-none"
          >
            <motion.p
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="font-cormorant text-lg md:text-xl"
              style={{ color: 'rgba(255,183,197,0.8)' }}
            >
              Click the heart to open your message 💌
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Love Letter Modal */}
      <AnimatePresence>
        {letterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center p-4 z-20"
            style={{ background: 'rgba(10,6,18,0.85)', backdropFilter: 'blur(20px)' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateX: -20 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 150, damping: 20 }}
              className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl p-8 md:p-12"
              style={{
                background: 'linear-gradient(135deg, rgba(37,5,53,0.95), rgba(26,8,40,0.95))',
                border: '1px solid rgba(255,107,149,0.3)',
                boxShadow: '0 0 60px rgba(255,107,149,0.2), 0 0 120px rgba(107,63,160,0.15), inset 0 0 60px rgba(255,107,149,0.05)',
              }}
            >
              {/* Decorative header */}
              <div className="text-center mb-8">
                <motion.div
                  className="text-5xl mb-4"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  ❤️
                </motion.div>
                <div
                  className="mx-auto"
                  style={{
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, rgba(255,107,149,0.6), transparent)',
                  }}
                />
              </div>

              {/* Letter content */}
              <div className="space-y-5">
                {loveLetterParagraphs.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.15, duration: 0.7 }}
                    className={
                      i === 0
                        ? 'font-dancing text-2xl md:text-3xl font-bold'
                        : i === loveLetterParagraphs.length - 1
                        ? 'font-dancing text-xl md:text-2xl text-right'
                        : paragraph === 'Happy Birthday, Maiza.'
                        ? 'font-playfair text-xl md:text-2xl font-bold italic'
                        : 'font-cormorant text-lg md:text-xl leading-relaxed'
                    }
                    style={{
                      color:
                        i === 0 || i === loveLetterParagraphs.length - 1 || paragraph === 'Happy Birthday, Maiza.'
                          ? '#ffb7c5'
                          : 'rgba(255,220,235,0.9)',
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Decorative footer */}
              <div className="text-center mt-8">
                <div
                  className="mx-auto mb-6"
                  style={{
                    height: '1px',
                    background: 'linear-gradient(90deg, transparent, rgba(255,107,149,0.6), transparent)',
                  }}
                />
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="flex gap-4 justify-center flex-wrap"
                >
                  <button
                    onClick={() => setLetterOpen(false)}
                    className="font-cormorant text-base px-6 py-2 rounded-full cursor-pointer"
                    style={{
                      border: '1px solid rgba(255,183,197,0.3)',
                      color: 'rgba(255,183,197,0.7)',
                      background: 'transparent',
                    }}
                  >
                    Close
                  </button>
                  <button
                    onClick={onNext}
                    className="font-playfair text-base px-8 py-3 rounded-full cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, rgba(183,110,121,0.9), rgba(107,63,160,0.9))',
                      border: '1px solid rgba(255,183,197,0.5)',
                      color: '#fff',
                      boxShadow: '0 0 30px rgba(183,110,121,0.4)',
                    }}
                  >
                    The Final Surprise ✨
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
