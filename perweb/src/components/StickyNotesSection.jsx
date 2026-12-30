import { motion } from 'framer-motion'

const REMINDERS = [
  { text: "You're beautiful even when you don't feel like it.", bg: '#FFF4D2', rotate: -1.8 },
  { text: 'You are allowed to rest.', bg: '#FFE2EB', rotate: 1.5 },
  { text: "You don't have to be productive today.", bg: '#EFE6FC', rotate: -1.2 },
  { text: "It's okay to be a little emotional.", bg: '#FFE8D9', rotate: 1.8 },
  { text: 'You are loved more than you know, Jiya.', bg: '#FFDCE8', rotate: -1.5 },
  { text: 'You deserve all the softness in the world.', bg: '#E9F5EE', rotate: 1.3 },
  { text: "Please don't be too hard on yourself, baby.", bg: '#F4E9FF', rotate: -1.1 },
]

export function StickyNotesSection() {
  return (
    <section className="section-wrap" id="reminders-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-kicker">📌 Little Reminders</div>
        <h2 className="section-title">Some things you need to remember, my pretty Jiya ♡</h2>
      </motion.div>

      <div className="notes-board">
        {REMINDERS.map((note, idx) => (
          <motion.div
            key={note.text}
            className="sticky-note"
            style={{ backgroundColor: note.bg }}
            initial={{ opacity: 0, y: 20, rotate: note.rotate }}
            whileInView={{ opacity: 1, y: 0, rotate: note.rotate }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            whileHover={{ y: -7, rotate: 0, scale: 1.03 }}
          >
            <span className="sticky-pin" aria-hidden="true" />
            <p className="sticky-note-text">{note.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
