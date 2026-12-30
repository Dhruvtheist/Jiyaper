import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const LOVE_MESSAGES = [
  'I wish I could teleport to you right now, Jiya.',
  "You're literally my favourite notification.",
  "If hugs could travel through screens, you'd be buried in them.",
  'My favourite place is wherever you are, baby.',
  'You are my pretty little world, Jiya.',
  'I love you more than words can explain.',
  'Just a reminder: you make my whole day brighter just by existing. ♡',
  'Sending you a forehead kiss and a warm blanket from Dhruv right now. 🧸',
  'Even on your hardest days, you are still the cutest girl in the universe.',
  "Whenever you feel overwhelmed, remember Dhruv is always in your corner. 💗",
  'You deserve unlimited cuddles, snacks, and gentle naps today, princess.',
  'No matter what today feels like, my heart is always hugging yours. 💕',
]

export function SurpriseSection({ onTriggerBurst }) {
  const [messageIndex, setMessageIndex] = useState(null)
  const [clickCount, setClickCount] = useState(0)

  const handleClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const originX = rect.left + rect.width / 2
    const originY = rect.top + rect.height / 2
    onTriggerBurst(originX, originY, 20)

    let nextIndex = Math.floor(Math.random() * LOVE_MESSAGES.length)
    if (LOVE_MESSAGES.length > 1 && nextIndex === messageIndex) {
      nextIndex = (nextIndex + 1) % LOVE_MESSAGES.length
    }
    setMessageIndex(nextIndex)
    setClickCount((prev) => prev + 1)
  }

  return (
    <section className="section-wrap" id="surprise-section">
      <motion.div
        className="surprise-box"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-kicker">✨ Extra Affection</div>
        <h2 className="section-title" style={{ marginBottom: '0.6rem' }}>
          Need a little extra boost of love, Jiya?
        </h2>
        <p className="section-subtitle" style={{ marginBottom: '1.5rem' }}>
          Tap the button as many times as you want — there&apos;s an endless supply for you.
        </p>

        <div className="surprise-btn-wrap">
          <motion.button
            type="button"
            className="cta-button"
            onClick={handleClick}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
          >
            <span>Click here if you need extra love 💗</span>
          </motion.button>
        </div>

        <AnimatePresence mode="wait">
          {messageIndex !== null && (
            <motion.div
              key={`${messageIndex}-${clickCount}`}
              className="surprise-note-card"
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <p className="surprise-quote">&ldquo;{LOVE_MESSAGES[messageIndex]}&rdquo;</p>
              <p className="surprise-counter">
                Extra love sent: {clickCount} {clickCount === 1 ? 'time' : 'times'} 💌
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
