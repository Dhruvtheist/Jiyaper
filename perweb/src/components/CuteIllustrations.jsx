import { AnimatePresence, motion } from 'framer-motion'

export function TeddyWithHeart({ size = 180, variant = 'hero' }) {
  const furColor = variant === 'closing' ? '#F3D2B3' : '#EBC3A0'
  const earInner = '#FFC4D6'
  const snoutColor = '#FFF5EC'
  const heartColor = variant === 'closing' ? '#FF7AA2' : '#FF85A9'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Cute teddy bear holding a heart"
      className="bear-bob"
    >
      {/* Soft ground shadow */}
      <ellipse cx="100" cy="182" rx="52" ry="10" fill="#E9B8C8" fillOpacity="0.32" />

      {/* Left & Right Ears */}
      <circle cx="52" cy="54" r="24" fill={furColor} />
      <circle cx="52" cy="54" r="14" fill={earInner} />
      <circle cx="148" cy="54" r="24" fill={furColor} />
      <circle cx="148" cy="54" r="14" fill={earInner} />

      {/* Body */}
      <ellipse cx="100" cy="136" rx="48" ry="44" fill={furColor} />
      <ellipse cx="100" cy="140" rx="30" ry="28" fill={snoutColor} fillOpacity="0.7" />

      {/* Little Feet */}
      <ellipse cx="66" cy="168" rx="18" ry="13" fill={furColor} />
      <ellipse cx="66" cy="169" rx="10" ry="7" fill={earInner} fillOpacity="0.7" />
      <ellipse cx="134" cy="168" rx="18" ry="13" fill={furColor} />
      <ellipse cx="134" cy="169" rx="10" ry="7" fill={earInner} fillOpacity="0.7" />

      {/* Head */}
      <ellipse cx="100" cy="84" rx="50" ry="44" fill={furColor} />

      {/* Rosy Cheeks */}
      <ellipse cx="66" cy="92" rx="10" ry="6.5" fill="#FF9EB8" fillOpacity="0.6" />
      <ellipse cx="134" cy="92" rx="10" ry="6.5" fill="#FF9EB8" fillOpacity="0.6" />

      {/* Snout */}
      <ellipse cx="100" cy="95" rx="20" ry="15" fill={snoutColor} />
      {/* Nose */}
      <ellipse cx="100" cy="89" rx="6.5" ry="4.5" fill="#6D454F" />
      {/* Cute Smile */}
      <path
        d="M93 97.5C95.5 101 98.5 101 100 98.5C101.5 101 104.5 101 107 97.5"
        stroke="#6D454F"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Sparkly Eyes */}
      <circle cx="79" cy="79" r="5.5" fill="#4A333B" />
      <circle cx="77.2" cy="77" r="2" fill="#FFFFFF" />
      <circle cx="121" cy="79" r="5.5" fill="#4A333B" />
      <circle cx="119.2" cy="77" r="2" fill="#FFFFFF" />

      {/* Little Ribbon Bow */}
      {variant === 'closing' && (
        <g transform="translate(100, 118)">
          <path d="M-14 -6L0 0L-14 6Z" fill="#D7B8F3" />
          <path d="M14 -6L0 0L14 6Z" fill="#D7B8F3" />
          <circle cx="0" cy="0" r="4" fill="#B991E6" />
        </g>
      )}

      {/* Holding Heart */}
      <g className="bear-heart-pulse">
        <path
          d="M100 156C100 156 68 136 68 117C68 107.5 75.5 101 84.5 101C91 101 96.5 104.8 100 110.2C103.5 104.8 109 101 115.5 101C124.5 101 132 107.5 132 117C132 136 100 156 100 156Z"
          fill={heartColor}
        />
        <path
          d="M80 112C80 109 82.5 107 85 107"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
      </g>

      {/* Paws hugging the heart */}
      <ellipse cx="67" cy="130" rx="14" ry="11" transform="rotate(-22 67 130)" fill={furColor} />
      <ellipse cx="133" cy="130" rx="14" ry="11" transform="rotate(22 133 130)" fill={furColor} />
    </svg>
  )
}

export function EnvelopeIllustration() {
  return (
    <svg
      width="126"
      height="94"
      viewBox="0 0 126 94"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="6" y="12" width="114" height="76" rx="16" fill="#FFE6EE" stroke="#F49DB3" strokeWidth="2.5" />
      <path d="M9 17L63 54L117 17" fill="#FFD4E2" stroke="#F49DB3" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M10 83L45 50" stroke="#F49DB3" strokeWidth="2" strokeLinecap="round" />
      <path d="M116 83L81 50" stroke="#F49DB3" strokeWidth="2" strokeLinecap="round" />
      {/* Wax Heart Seal */}
      <circle cx="63" cy="51" r="14" fill="#F27293" />
      <path
        d="M63 58C63 58 55 52.8 55 47.8C55 45.3 57 43.5 59.3 43.5C61 43.5 62.3 44.5 63 45.8C63.7 44.5 65 43.5 66.7 43.5C69 43.5 71 45.3 71 47.8C71 52.8 63 58 63 58Z"
        fill="#FFF5F8"
      />
    </svg>
  )
}

const AMBIENT_ELEMENTS = [
  { char: '♡', top: '8%', left: '6%', size: '1.35rem', color: '#f2849e', dur: '11s', delay: '0s', rot: '-10deg' },
  { char: '✦', top: '14%', left: '88%', size: '1.2rem', color: '#c4a7e7', dur: '9s', delay: '1s', rot: '12deg' },
  { char: '🌸', top: '28%', left: '4%', size: '1.3rem', color: '#f2849e', dur: '14s', delay: '0.5s', rot: '-8deg' },
  { char: '🦋', top: '36%', left: '92%', size: '1.35rem', color: '#b596e6', dur: '13s', delay: '2s', rot: '8deg' },
  { char: '✨', top: '52%', left: '7%', size: '1.15rem', color: '#f6a87f', dur: '10s', delay: '1.5s', rot: '0deg' },
  { char: '♡', top: '63%', left: '91%', size: '1.5rem', color: '#ff9ebb', dur: '12s', delay: '0.8s', rot: '14deg' },
  { char: '✧', top: '76%', left: '5%', size: '1.25rem', color: '#c4a7e7', dur: '11s', delay: '2.2s', rot: '-12deg' },
  { char: '🌷', top: '86%', left: '89%', size: '1.35rem', color: '#f2849e', dur: '15s', delay: '1.2s', rot: '6deg' },
]

export function AmbientBackground() {
  return (
    <div className="ambient-layer" aria-hidden="true">
      {AMBIENT_ELEMENTS.map((item, idx) => (
        <span
          key={idx}
          className="ambient-item"
          style={{
            top: item.top,
            left: item.left,
            fontSize: item.size,
            color: item.color,
            '--dur': item.dur,
            '--delay': item.delay,
            '--rot': item.rot,
          }}
        >
          {item.char}
        </span>
      ))}
    </div>
  )
}

export function HeartBurstOverlay({ bursts }) {
  return (
    <AnimatePresence>
      {bursts.map((particle) => (
        <motion.span
          key={particle.id}
          className="burst-particle"
          initial={{
            x: particle.startX,
            y: particle.startY,
            scale: 0.3,
            opacity: 1,
            rotate: 0,
          }}
          animate={{
            x: particle.startX + particle.dx,
            y: particle.startY + particle.dy,
            scale: [0.6, particle.scale, 0.2],
            opacity: [1, 1, 0],
            rotate: particle.rotate,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: particle.duration, ease: 'easeOut' }}
          style={{ fontSize: `${particle.fontSize}px` }}
          aria-hidden="true"
        >
          {particle.symbol}
        </motion.span>
      ))}
    </AnimatePresence>
  )
}
