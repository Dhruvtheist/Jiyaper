import { motion } from 'framer-motion'

const CARE_ITEMS = [
  { icon: '🧸', text: 'Give you the biggest warm hug.', tint: '#FFE3EC' },
  { icon: '🍫', text: 'Bring you all your favourite chocolates.', tint: '#FFEAD9' },
  { icon: '🥺', text: 'Let you rest with your head on my lap.', tint: '#EFE5FC' },
  { icon: '💆', text: 'Give you a gentle head massage.', tint: '#FFF2D6' },
  { icon: '🎀', text: 'Play with your hair until you fall asleep.', tint: '#FFE4F0' },
  { icon: '💗', text: 'Kiss your forehead a hundred times.', tint: '#FFDCE6' },
  { icon: '🍓', text: 'Get you your favourite snacks.', tint: '#FFE8DF' },
  { icon: '💤', text: 'Let you sleep without disturbing you.', tint: '#E8E9FC' },
]

export function CareCardsSection() {
  return (
    <section className="section-wrap" id="care-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-kicker">🌸 Spoiling You</div>
        <h2 className="section-title">Things I wish I could do for you</h2>
        <p className="section-subtitle">
          If I were right next to you right now, Jiya, here&apos;s my whole to-do list for taking
          care of my princess.
        </p>
      </motion.div>

      <div className="care-grid">
        {CARE_ITEMS.map((item, idx) => (
          <motion.div
            key={item.text}
            className="care-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.04 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <div className="care-icon-badge" style={{ backgroundColor: item.tint }}>
              <span role="img" aria-hidden="true">
                {item.icon}
              </span>
            </div>
            <p className="care-text">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
