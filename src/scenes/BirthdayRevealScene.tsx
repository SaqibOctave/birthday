import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import ParticleField from '../components/ParticleField'
import Fireworks from '../components/Fireworks'
import Confetti from '../components/Confetti'

interface BirthdayRevealSceneProps {
  onNext: () => void
}

// Keep words as atomic units so flex-wrap never splits mid-word
const words = ['Happy', 'Birthday', 'MAIZA', '❤️']

export default function BirthdayRevealScene({ onNext }: BirthdayRevealSceneProps) {
  let globalIdx = 0
  const wordLetters = words.map((word) => {
    const chars = word === '❤️' ? ['❤️'] : word.split('')
    return chars.map((char) => ({ char, idx: globalIdx++ }))
  })

  return (
    <div
      className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{ background: 'radial-gradient(ellipse at center, #2a0840 0%, #0a0612 70%)' }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.2} />
          <ParticleField count={500} spread={20} size={0.07} speed={0.15} />
          <Fireworks active={true} />
          <Confetti active={true} count={100} />
        </Suspense>
      </Canvas>

      <div className="relative z-10 text-center px-6 py-16 max-w-4xl w-full mx-auto">

        {/* Main title — words as atomic units, wrap only between words */}
        <div className="mb-8 overflow-hidden">
          <motion.div
            className="flex flex-wrap justify-center items-baseline gap-x-4 gap-y-2"
            initial="hidden"
            animate="visible"
          >
            {wordLetters.map((chars, wi) => (
              <span key={wi} className="inline-flex whitespace-nowrap">
                {chars.map(({ char, idx }) => (
                  <motion.span
                    key={idx}
                    className="font-dancing font-bold glow-text inline-block"
                    style={{
                      fontSize: 'clamp(2rem, 5.5vw, 5rem)',
                      color: char === '❤️' ? '#ff6b95' : '#ffb7c5',
                      textShadow:
                        '0 0 30px rgba(255,107,149,0.8), 0 0 60px rgba(183,110,121,0.6)',
                    }}
                    variants={{
                      hidden: { opacity: 0, y: 60, rotateX: -90 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        transition: {
                          delay: idx * 0.05,
                          duration: 0.6,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 1.2 }}
          className="font-cormorant text-xl md:text-3xl mb-6 tracking-widest uppercase"
          style={{ color: 'rgba(200,162,200,0.9)', letterSpacing: '0.15em' }}
        >
          8 Years. Countless Memories. Infinite Love.
        </motion.p>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 2.8, duration: 1 }}
          className="mx-auto mb-8"
          style={{
            height: '1px',
            maxWidth: '400px',
            background: 'linear-gradient(90deg, transparent, rgba(255,183,197,0.8), transparent)',
          }}
        />

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 1 }}
          className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-10"
        >
          {[
            { num: '8', label: 'Beautiful Years' },
            { num: '∞', label: 'Memories Made' },
            { num: '❤️', label: 'Always & Forever' },
          ].map((item, i) => (
            <div key={i} className="text-center glass rounded-2xl p-4">
              <div
                className="font-playfair text-3xl font-bold mb-1"
                style={{ color: '#ffb7c5' }}
              >
                {item.num}
              </div>
              <div
                className="font-cormorant text-sm"
                style={{ color: 'rgba(200,162,200,0.8)' }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA button — centered with margin-top */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 0.8 }}
          className="flex justify-center mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="font-playfair text-base md:text-lg pt-4 px-20 py-4 rounded cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, rgba(183,110,121,0.9), rgba(107,63,160,0.9))',
              border: '1px solid rgba(255,183,197,0.5)',
              color: '#fff',
              boxShadow:
                '0 0 40px rgba(183,110,121,0.6), 0 0 80px rgba(107,63,160,0.3)',
            }}
          >
            Explore Our Journey Together 🌸
          </motion.button>
        </motion.div>

      </div>
    </div>
  )
}
