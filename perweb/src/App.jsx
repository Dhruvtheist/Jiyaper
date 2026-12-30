import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { AmbientBackground, HeartBurstOverlay } from './components/CuteIllustrations'
import { HeroSection } from './components/HeroSection'
import { LoveLetterSection } from './components/LoveLetterSection'
import { CareCardsSection } from './components/CareCardsSection'
import { StickyNotesSection } from './components/StickyNotesSection'
import { MoodSection } from './components/MoodSection'
import { SurpriseSection } from './components/SurpriseSection'
import { ClosingSection } from './components/ClosingSection'

const BURST_SYMBOLS = ['💗', '💖', '💕', '♡', '✨', '🌸', '🎀']

export default function App() {
  const [bursts, setBursts] = useState([])

  const triggerHeartBurst = useCallback((originX, originY, count = 18) => {
    const now = Date.now()
    const newParticles = Array.from({ length: count }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.45
      const distance = 60 + Math.random() * 130
      return {
        id: `${now}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
        startX: originX,
        startY: originY,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 40,
        scale: 0.9 + Math.random() * 0.7,
        rotate: (Math.random() - 0.5) * 140,
        duration: 0.85 + Math.random() * 0.45,
        fontSize: 16 + Math.floor(Math.random() * 14),
        symbol: BURST_SYMBOLS[Math.floor(Math.random() * BURST_SYMBOLS.length)],
      }
    })

    setBursts((prev) => [...prev, ...newParticles])
    setTimeout(() => {
      const ids = new Set(newParticles.map((p) => p.id))
      setBursts((prev) => prev.filter((p) => !ids.has(p.id)))
    }, 1500)
  }, [])

  const handleOpenSurprise = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    triggerHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18)
    const letterEl = document.getElementById('letter-section')
    if (letterEl) {
      letterEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        <AmbientBackground />
        <HeartBurstOverlay bursts={bursts} />

        <main>
          <HeroSection onOpenSurprise={handleOpenSurprise} />

          <div className="lace-divider" aria-hidden="true">
            <span>♡</span>
          </div>

          <LoveLetterSection />

          <div className="lace-divider" aria-hidden="true">
            <span>🌸</span>
          </div>

          <CareCardsSection />

          <div className="lace-divider" aria-hidden="true">
            <span>✨</span>
          </div>

          <StickyNotesSection />

          <div className="lace-divider" aria-hidden="true">
            <span>💗</span>
          </div>

          <MoodSection />

          <div className="lace-divider" aria-hidden="true">
            <span>🎀</span>
          </div>

          <SurpriseSection onTriggerBurst={triggerHeartBurst} />
        </main>

        <ClosingSection />
      </div>
    </MotionConfig>
  )
}
