import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const memories = [
  {
    year: 'Year 1',
    title: 'The Beginning',
    emoji: '✨',
    description: 'The moment our story started — when the universe decided we were meant to cross paths. Every great journey begins with a single beautiful step.',
    color: '#ffb7c5',
  },
  {
    year: 'Year 2',
    title: 'Becoming Best Friends',
    emoji: '💕',
    description: 'When I realized you were not just someone I knew — you were someone who truly understood me. Our friendship became the foundation of everything.',
    color: '#c8a2c8',
  },
  {
    year: 'Year 3',
    title: 'Creating Beautiful Memories',
    emoji: '🌸',
    description: 'Laughter, adventures, secrets shared under the stars. Every moment with you became a memory worth keeping forever.',
    color: '#e8a0b4',
  },
  {
    year: 'Year 4',
    title: 'Growing Together',
    emoji: '🌹',
    description: 'We grew, we changed, but we always grew towards each other. Like two flowers reaching for the same light.',
    color: '#d4a0c8',
  },
  {
    year: 'Year 5',
    title: 'Supporting Each Other',
    emoji: '🤝',
    description: 'Through every storm and every sunshine, we held on. Your strength became my strength, and mine became yours.',
    color: '#b8a0d4',
  },
  {
    year: 'Year 6',
    title: 'Endless Laughter',
    emoji: '😊',
    description: 'The sound of your laughter is one of the most beautiful things I have ever heard. Thank you for filling my world with joy.',
    color: '#ffc0cb',
  },
  {
    year: 'Year 7',
    title: 'Stronger Than Ever',
    emoji: '❤️',
    description: 'Seven years of proof that what we have is rare and real. Not everyone gets a bond this strong — and I am endlessly grateful for ours.',
    color: '#e87090',
  },
  {
    year: 'Year 8',
    title: 'Still My Favorite Person',
    emoji: '🌙',
    description: 'Eight years later, and you still make my world brighter. Still my favorite person to laugh with, talk to, and simply be around.',
    color: '#c878b8',
  },
]

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r},${g},${b}`
}

function MemoryCard({ memory, index }: { memory: typeof memories[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const isLeft = index % 2 === 0

  const card = (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-3xl p-5 md:p-7 relative overflow-hidden w-full"
      style={{
        background: `linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(${hexToRgb(memory.color)},0.13) 100%)`,
        border: `1px solid ${memory.color}45`,
        boxShadow: `0 8px 40px ${memory.color}18`,
      }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 16px 60px ${memory.color}35`,
      }}
    >
      {/* Glow blob */}
      <div
        className="absolute top-0 right-0 w-28 h-28 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${memory.color}50, transparent)`,
          transform: 'translate(30%, -30%)',
          filter: 'blur(25px)',
        }}
      />

      {/* Photo placeholder */}
      <div
        className="w-full h-28 rounded-2xl mb-4 flex items-center justify-center"
        style={{
          background: `linear-gradient(135deg, ${memory.color}25, ${memory.color}0d)`,
          border: `1px dashed ${memory.color}45`,
        }}
      >
        <span
          className="font-cormorant text-xs tracking-widest"
          style={{ color: memory.color, opacity: 0.5 }}
        >
          PHOTO COMING SOON
        </span>
      </div>

      <div className="flex items-start gap-3 mb-2">
        <span className="text-2xl leading-none mt-0.5">{memory.emoji}</span>
        <div>
          <p className="font-dancing text-base font-bold" style={{ color: memory.color }}>
            {memory.year}
          </p>
          <h3 className="font-playfair text-lg md:text-xl font-bold" style={{ color: '#fff5f8' }}>
            {memory.title}
          </h3>
        </div>
      </div>

      <p
        className="font-cormorant text-sm md:text-base leading-relaxed"
        style={{ color: 'rgba(255,220,230,0.8)' }}
      >
        {memory.description}
      </p>
    </motion.div>
  )

  const dot = (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={isInView ? { scale: 1, opacity: 1 } : {}}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs text-white z-10 shrink-0"
      style={{
        background: `radial-gradient(circle, ${memory.color}, ${memory.color}90)`,
        boxShadow: `0 0 18px ${memory.color}90, 0 0 35px ${memory.color}40`,
      }}
    >
      {index + 1}
    </motion.div>
  )

  return (
    <div ref={ref} className="w-full mb-10">
      {/* ── Desktop layout: 3-column per row ── */}
      <div className="hidden md:grid items-start" style={{ gridTemplateColumns: '1fr 36px 1fr' }}>
        {/* Left slot */}
        <div className="pr-6 flex justify-end">
          {isLeft ? card : <div />}
        </div>

        {/* Center dot */}
        <div className="flex justify-center pt-4">
          {dot}
        </div>

        {/* Right slot */}
        <div className="pl-6 flex justify-start">
          {!isLeft ? card : <div />}
        </div>
      </div>

      {/* ── Mobile layout: icon + card inline ── */}
      <div className="flex md:hidden gap-4 items-start">
        <div className="pt-4 shrink-0">{dot}</div>
        <div className="flex-1 min-w-0">{card}</div>
      </div>
    </div>
  )
}

interface MemoryJourneySceneProps {
  onNext: () => void
}

export default function MemoryJourneyScene({ onNext }: MemoryJourneySceneProps) {
  return (
    <div
      className="relative w-full min-h-screen py-16 px-4"
      style={{
        background: 'linear-gradient(180deg, #0a0612 0%, #1a0828 30%, #0d0420 70%, #0a0612 100%)',
      }}
    >
      {/* Floating background particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 3,
              height: 3,
              left: `${(i / 25) * 100}%`,
              top: `${(i / 25) * 100}%`,
              background: ['#ffb7c5', '#c8a2c8', '#b76e79'][i % 3],
              opacity: 0.35,
            }}
            animate={{ y: [0, -25, 0], opacity: [0.15, 0.5, 0.15] }}
            transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <h2
            className="font-dancing text-5xl md:text-7xl font-bold mb-4 glow-text"
            style={{ color: '#ffb7c5' }}
          >
            Our Journey
          </h2>
          <p
            className="font-cormorant text-lg md:text-xl tracking-widest uppercase"
            style={{ color: 'rgba(200,162,200,0.7)', letterSpacing: '0.2em' }}
          >
            8 Years of Beautiful Memories
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mx-auto mt-6"
            style={{
              height: '1px',
              maxWidth: '300px',
              background: 'linear-gradient(90deg, transparent, rgba(255,183,197,0.8), transparent)',
            }}
          />
        </motion.div>

        {/* Timeline wrapper — vertical line runs through the center column */}
        <div className="relative">
          {/* Vertical line — desktop only, sits behind the dots */}
          <div
            className="hidden md:block absolute top-0 bottom-0 pointer-events-none"
            style={{
              left: '50%',
              transform: 'translateX(-50%)',
              width: '1px',
              background:
                'linear-gradient(180deg, transparent 0%, rgba(255,183,197,0.4) 8%, rgba(200,162,200,0.4) 92%, transparent 100%)',
            }}
          />

          {memories.map((memory, index) => (
            <MemoryCard key={index} memory={memory} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="font-playfair text-base md:text-lg px-10 py-4 rounded-full cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, rgba(183,110,121,0.9), rgba(107,63,160,0.9))',
              border: '1px solid rgba(255,183,197,0.5)',
              color: '#fff',
              boxShadow: '0 0 40px rgba(183,110,121,0.5)',
            }}
          >
            A Message From the Heart 💌
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
