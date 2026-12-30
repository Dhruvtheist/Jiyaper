import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EnvelopeIllustration } from './CuteIllustrations'

export function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section className="section-wrap" id="letter-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-kicker">💌 Love Note</div>
        <h2 className="section-title">To my favourite girl, Jiya...</h2>
      </motion.div>

      <div className="envelope-wrapper">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-envelope"
              className="closed-envelope-card"
              role="button"
              tabIndex={0}
              aria-label="Open love letter from Dhruv"
              onClick={() => setIsOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setIsOpen(true)
                }
              }}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, rotateX: -20 }}
              transition={{ duration: 0.4 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="envelope-svg-wrap">
                <EnvelopeIllustration />
              </div>
              <p className="envelope-prompt">Tap to open your letter, Jiya ♡</p>
              <p className="envelope-hint">Sealed with a million virtual kisses from Dhruv</p>
            </motion.div>
          ) : (
            <motion.article
              key="open-letter"
              className="letter-paper"
              initial={{ opacity: 0, y: 24, scale: 0.92, rotateX: 16 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="washi-tape" aria-hidden="true" />
              <h3 className="letter-heading">To my favourite girl, Jiya...</h3>

              <div className="letter-body">
                <p>
                  Hey baby, I know you might be feeling uncomfortable, tired, irritated, or just
                  not yourself today. I wish I could be right there with you, holding you close,
                  playing with your hair, and making sure you don&apos;t have to worry about
                  anything.
                </p>
                <p>
                  I know I can&apos;t magically take all the pain away, but I hope I can at least
                  make you smile a little.
                </p>
                <p>
                  You don&apos;t have to be happy all the time, you don&apos;t have to pretend
                  you&apos;re okay, and you definitely don&apos;t have to do anything except take
                  care of yourself, princess.
                </p>
                <p>
                  You&apos;re my pretty Jiya on your best days and your worst days. I love you in
                  every mood, every version, and every little moment.
                </p>
                <p>
                  Now please drink some water, get cozy, eat something yummy, and remember that your
                  boy, Dhruv, loves you SO MUCH.
                </p>
                <p>Sending you the biggest virtual hug and a million kisses. ♡</p>
              </div>

              <button
                type="button"
                className="letter-close-btn"
                onClick={() => setIsOpen(false)}
              >
                Fold letter back into envelope 💌
              </button>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
