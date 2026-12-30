import { motion } from 'framer-motion'
import { TeddyWithHeart } from './CuteIllustrations'

const HERO_FLOATING_HEARTS = [
  { symbol: '💗', x: -64, y: -48, delay: 0 },
  { symbol: '✨', x: 64, y: -52, delay: 0.5 },
  { symbol: '♡', x: -72, y: 14, delay: 0.9 },
  { symbol: '🌸', x: 70, y: 18, delay: 1.2 },
  { symbol: '💕', x: 0, y: -76, delay: 0.3 },
]

export function HeroSection({ onOpenSurprise }) {
  return (
    <section className="hero-section" id="hero">
      <motion.div
        className="hero-card"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-badge">
          <span>🌷</span>
          <span>A Little Hug For Jiya</span>
        </div>

        <h1 className="hero-title">Hey, my Jiya ♡</h1>

        <p className="hero-subtitle">
          I know today might not be the easiest day, so I made a little something just for you,
          my pretty girl.
        </p>

        <div className="character-stage">
          <div className="character-glow" />
          <TeddyWithHeart size={182} variant="hero" />

          {HERO_FLOATING_HEARTS.map((item, idx) => (
            <motion.span
              key={idx}
              className="hero-floating-heart"
              style={{
                left: `calc(50% + ${item.x}px)`,
                top: `calc(50% + ${item.y}px)`,
                fontSize: '1.18rem',
                color: '#e76d89',
              }}
              animate={{
                y: [0, -9, 0],
                scale: [0.95, 1.14, 0.95],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2.8 + idx * 0.3,
                repeat: Infinity,
                delay: item.delay,
                ease: 'easeInOut',
              }}
              aria-hidden="true"
            >
              {item.symbol}
            </motion.span>
          ))}
        </div>

        <div>
          <motion.button
            type="button"
            className="cta-button"
            onClick={onOpenSurprise}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Open your little surprise 💌</span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  )
}
