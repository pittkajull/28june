import { useMemo } from 'react'

/**
 * Celestial background elements — subtle stars, crescent moon, warm horizon glow.
 * Purely decorative; sits behind all content via z-index.
 */

/* ── Twinkling Stars ───────────────────────────────────────────────── */

function seededRandom(seed) {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return (s - 1) / 2147483646
  }
}

function Stars({ count = 20 }) {
  const stars = useMemo(() => {
    const rand = seededRandom(42)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${rand() * 100}%`,
      top: `${rand() * 100}%`,
      size: 1 + rand() * 2.5,
      delay: rand() * 8,
      duration: 2 + rand() * 4,
      opacity: 0.15 + rand() * 0.45,
    }))
  }, [count])

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-petal-50 animate-twinkle"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

/* ── Crescent Moon ─────────────────────────────────────────────────── */

function CrescentMoon() {
  return (
    <div
      className="pointer-events-none absolute z-0"
      aria-hidden="true"
      style={{ top: '12%', right: '10%' }}
    >
      <svg
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
        className="opacity-[0.07]"
      >
        {/* Outer glow */}
        <circle cx="30" cy="30" r="28" fill="url(#moon-glow)" />
        {/* Crescent shape — large circle minus offset smaller circle */}
        <defs>
          <mask id="crescent-mask">
            <rect width="60" height="60" fill="white" />
            <circle cx="40" cy="26" r="22" fill="black" />
          </mask>
          <radialGradient id="moon-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d4a84b" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#d4a84b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="28" cy="30" r="18" fill="#fdf0f4" mask="url(#crescent-mask)" />
      </svg>
    </div>
  )
}

/* ── Warm Horizon Glow ─────────────────────────────────────────────── */

function HorizonGlow({ position = 'bottom', color = 'rose' }) {
  const gradients = {
    rose: 'from-rose-500/8 via-rose-400/4 to-transparent',
    gold: 'from-gold-300/8 via-gold-400/4 to-transparent',
    mixed: 'from-rose-500/6 via-gold-300/4 to-transparent',
  }

  const positionClass =
    position === 'top'
      ? 'top-0 left-0 right-0 h-32 bg-gradient-to-b'
      : 'bottom-0 left-0 right-0 h-32 bg-gradient-to-t'

  return (
    <div
      className={`pointer-events-none absolute z-0 ${positionClass} ${gradients[color]}`}
      aria-hidden="true"
    />
  )
}

/* ── Exported Composition ──────────────────────────────────────────── */

export function CelestialBg() {
  return (
    <>
      <Stars count={22} />
    </>
  )
}

export { CrescentMoon, HorizonGlow, Stars }
