import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const MOOD_OPTIONS = [
  {
    id: 'cuddles',
    emoji: '🥺',
    label: 'I need cuddles.',
    response:
      "Come here, Jiya. Imagine me giving you the biggest hug ever. I'm not letting go. 🫂",
  },
  {
    id: 'annoyed',
    emoji: '😭',
    label: 'Everything is annoying.',
    response:
      "It's okay to be grumpy, sweetheart. You don't have to explain anything. Dhruv is right here for you. 💗",
  },
  {
    id: 'sleep',
    emoji: '😴',
    label: 'I just want to sleep.',
    response:
      'Close those pretty eyes and get some rest, baby. Sending you sleepy forehead kisses. 🌙',
  },
  {
    id: 'chocolate',
    emoji: '🍫',
    label: 'I need chocolate RIGHT NOW.',
    response: "Someone get my pretty Jiya her chocolate immediately. It's an emergency! 🍫",
  },
]

export function MoodSection() {
  const [selectedId, setSelectedId] = useState(null)
  const selectedMood = MOOD_OPTIONS.find((m) => m.id === selectedId)

  return (
    <section className="section-wrap" id="mood-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-kicker">💭 Mood Check-In</div>
        <h2 className="section-title">Tell me how my princess is feeling today?</h2>
        <p className="section-subtitle">
          Tap whichever one matches right now, Jiya — you can switch anytime you want.
        </p>
      </motion.div>

      <motion.div
        className="mood-card"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <div className="mood-grid">
          {MOOD_OPTIONS.map((option) => {
            const isActive = option.id === selectedId
            return (
              <motion.button
                key={option.id}
                type="button"
                className={`mood-btn ${isActive ? 'active' : ''}`}
                onClick={() => setSelectedId(option.id)}
                whileTap={{ scale: 0.97 }}
                aria-pressed={isActive}
              >
                <span className="mood-emoji" aria-hidden="true">
                  {option.emoji}
                </span>
                <span>{option.label}</span>
              </motion.button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {selectedMood && (
            <motion.div
              key={selectedMood.id}
              className="mood-response-box"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <p className="mood-response-text">{selectedMood.response}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
