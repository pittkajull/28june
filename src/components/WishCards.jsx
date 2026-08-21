import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Section, SectionHeading } from './ui/Section'
import { HorizonGlow } from './ambient/CelestialBg'

const EASE = [0.22, 1, 0.36, 1]

const CARDS = [
  {
    id: 'moon',
    glyph: '☽',
    label: 'The Moon',
    body: "I once told you that when I look at the moon, I feel like I'm looking at you — giving me warmth, a sense of closeness, and the kind of embrace that makes everything feel safe. Every time the moon shows up in the night sky, I think of you and that feeling never fades.",
    accent: 'from-gold-300/20 to-gold-400/8',
  },
  {
    id: 'sunrise',
    glyph: '☀',
    label: 'The Sunrise',
    body: "When I see the sunrise, I imagine you — smiling softly as you wake up, hair still messy, eyes still half-closed. That quiet, gentle smile that makes the whole morning feel warmer. You have no idea how beautiful that image is in my head.",
    accent: 'from-rose-400/20 to-gold-300/10',
  },
  {
    id: 'sunset',
    glyph: '◐',
    label: 'The Sunset',
    body: "And when I watch the sunset, I see you — always smiling no matter how the day has been. Happy or sad, tired or at peace, you meet the end of each day with grace. That smile of yours, no matter the circumstance, is one of the most beautiful things I have ever known.",
    accent: 'from-rose-500/18 to-rose-600/8',
  },
]

function WishCard({ card, isOpen, onToggle, index }) {
  const reduced = usePrefersReducedMotion()

  return (
    <motion.div data-reveal className="flex justify-center">
      <motion.button
        type="button"
        onClick={onToggle}
        whileHover={reduced ? undefined : { y: -8, scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="group relative w-full"
        style={{ perspective: '1200px', minHeight: '260px' }}
        aria-label={isOpen ? `Close ${card.label}` : `Open ${card.label}`}
      >
        {/* === CARD CONTAINER (flip) === */}
        <motion.div
          className="relative w-full h-full"
          animate={{ rotateY: isOpen ? 180 : 0 }}
          transition={
            reduced ? { duration: 0 } : { duration: 0.65, ease: EASE }
          }
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* ===== FRONT ===== */}
          <div
            className="absolute inset-0 w-full rounded-2xl overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(0deg)',
              background:
                'linear-gradient(145deg, rgba(90,24,46,0.6) 0%, rgba(58,14,32,0.8) 100%)',
              border: '1px solid rgba(184,64,96,0.15)',
            }}
          >
            {/* Accent gradient overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${card.accent} opacity-60`}
            />

            {/* Decorative border inset */}
            <div className="absolute inset-[6px] rounded-xl border border-petal-100/[0.06]" />

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 py-8">
              {/* Glyph with glow */}
              <div className="relative mb-5">
                <div className="absolute inset-0 rounded-full bg-gold-300/10 blur-xl scale-150" />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gold-300/20 bg-wine-100/40">
                  <span className="text-2xl text-gold-300/90">
                    {card.glyph}
                  </span>
                </div>
              </div>

              {/* Label */}
              <span className="font-serif text-lg text-petal-50 sm:text-xl text-center">
                {card.label}
              </span>

              {/* Hint */}
              <span className="mt-4 flex items-center gap-2 text-[0.55rem] uppercase tracking-[0.3em] text-ink-300/50 group-hover:text-ink-300/80 transition-colors">
                <span className="inline-block h-px w-4 bg-rose-400/25" />
                open
                <span className="inline-block h-px w-4 bg-rose-400/25" />
              </span>
            </div>

            {/* Corner fold */}
            <div
              className="absolute right-0 top-0 h-8 w-8 bg-rose-500/15 transition-all duration-300 group-hover:bg-rose-500/25"
              style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }}
            />
          </div>

          {/* ===== BACK ===== */}
          <div
            className="absolute inset-0 w-full rounded-2xl overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background:
                'linear-gradient(145deg, rgba(107,29,53,0.7) 0%, rgba(74,21,40,0.9) 100%)',
              border: '1px solid rgba(212,168,75,0.2)',
            }}
          >
            {/* Inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold-300/5 to-transparent" />

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 py-8">
              {/* Decorative quote */}
              <span className="font-serif text-2xl text-gold-400/40 leading-none mb-2">
                "
              </span>

              <p className="text-pretty font-hand text-[1.05rem] leading-[1.6] text-petal-100/90 text-center">
                {card.body}
              </p>

              <span className="mt-4 font-serif text-lg text-gold-400/40 leading-none">
                "
              </span>
            </div>

            {/* Glow */}
            <div className="absolute inset-0 rounded-2xl shadow-glow-rose" />
          </div>
        </motion.div>
      </motion.button>
    </motion.div>
  )
}

/** Section 5 — things I wish for you (moon, sunrise, sunset). */
export function WishCards() {
  const [open, setOpen] = useState(() => new Set())
  const revealRef = useScrollReveal({ y: 36, stagger: 0.08 })

  const toggle = useCallback((id) => {
    setOpen((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }, [])

  const allOpen = open.size === CARDS.length

  const toggleAll = useCallback(() => {
    setOpen((prev) =>
      prev.size === CARDS.length ? new Set() : new Set(CARDS.map((c) => c.id)),
    )
  }, [])

  return (
    <Section id="wishes" labelledBy="wishes-title" className="relative overflow-hidden">
      <HorizonGlow position="bottom" color="mixed" />
      <div ref={revealRef}>
        <SectionHeading
          id="wishes-title"
          eyebrow="When I look up"
          title="The Moon, The Sunrise, The Sunset"
          subtitle="Three things in the sky that always remind me of you."
        />

        <div className="mt-8 flex justify-center" data-reveal>
          <button
            type="button"
            onClick={toggleAll}
            className="rounded-full border border-rose-500/30 bg-wine-50/40 px-6 py-2 text-[0.66rem] uppercase tracking-[0.28em] text-petal-200/80 transition-all duration-300 hover:bg-wine-50/60 hover:text-gold-300 hover:border-rose-500/50"
          >
            {allOpen ? 'Close all' : 'Open all'}
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card, i) => (
            <WishCard
              key={card.id}
              card={card}
              index={i}
              isOpen={open.has(card.id)}
              onToggle={() => toggle(card.id)}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}

export default WishCards
