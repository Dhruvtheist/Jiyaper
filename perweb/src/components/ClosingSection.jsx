import { motion } from 'framer-motion'
import { TeddyWithHeart } from './CuteIllustrations'

export function ClosingSection() {
  return (
    <footer className="closing-section" id="closing-section">
      <motion.div
        className="closing-card"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
      >
        <div style={{ display: 'inline-block', marginBottom: '0.5rem' }}>
          <TeddyWithHeart size={150} variant="closing" />
        </div>

        <h2 className="section-title">One last thing, my love...</h2>

        <p className="closing-text">
          Periods will pass, bad moods will pass, and difficult days will pass. But one thing that
          isn&apos;t going anywhere is me loving you. So take your time, rest up, and let me spoil
          you with love.
        </p>

        <p className="closing-forever">I love you, my pretty Jiya. Always and forever. ♡</p>

        <div className="signature-block">
          <p className="signature-prelude">Made with all my love, just for you ♡</p>
          <p className="signature-main">
            <span>Made by your love, Dhruv</span>
            <span className="signature-heart" aria-hidden="true">
              💗
            </span>
          </p>
        </div>
      </motion.div>
    </footer>
  )
}
