import { useCallback, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { closing as copy } from '../content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Section, SectionHeading } from './ui/Section'
import { RotaryPhone } from './RotaryPhone'

const EASE = [0.22, 1, 0.36, 1]
const WISH_KEY = 'amalia-wish-v1'

/**
 * Section 7 — Closing.
 * Interactive candle, wish box (localStorage), and signature.
 */
export function ClosingSection() {
  const [candleLit, setCandleLit] = useState(false)
  const [wish, setWish] = useState('')
  const [savedWish, setSavedWish] = useState('')
  const reduced = usePrefersReducedMotion()
  const revealRef = useScrollReveal({ y: 30 })

  useEffect(() => {
    try {
      const stored = localStorage.getItem(WISH_KEY)
      if (stored) {
        setSavedWish(stored)
        setWish(stored)
      }
    } catch {
      // localStorage unavailable
    }
  }, [])

  const toggleCandle = useCallback(() => {
    setCandleLit((v) => !v)
  }, [])

  const saveWish = useCallback(() => {
    const trimmed = wish.trim()
    if (!trimmed) return
    try {
      localStorage.setItem(WISH_KEY, trimmed)
    } catch {
      // localStorage full or unavailable
    }
    setSavedWish(trimmed)
  }, [wish])

  const resetWish = useCallback(() => {
    setSavedWish('')
    setWish('')
    try {
      localStorage.removeItem(WISH_KEY)
    } catch {
      // ignore
    }
  }, [])

  return (
    <Section id="closing" labelledBy="closing-title" tone="close">
      <div ref={revealRef} className="flex flex-col items-center">
        <SectionHeading
          id="closing-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
        />

        <div className="mt-12 max-w-2xl space-y-6 text-center">
          {copy.body.map((paragraph, i) => (
            <p
              key={i}
              className="prose-letter text-balance"
              data-reveal
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Interactive candle */}
        <motion.button
          type="button"
          onClick={toggleCandle}
          aria-label={candleLit ? copy.candleLitHint : copy.candleHint}
          data-reveal
          whileHover={reduced ? undefined : { scale: 1.08, y: -4 }}
          whileTap={{ scale: 0.95 }}
          className="group mt-16 flex flex-col items-center gap-4"
        >
          <div className="relative">
            <motion.div
              aria-hidden="true"
              className="absolute -inset-16 rounded-full bg-gold-300/20 blur-3xl"
              animate={{ opacity: candleLit ? 1 : 0, scale: candleLit ? 1 : 0.6 }}
              transition={{ duration: 1, ease: EASE }}
            />

            <svg
              viewBox="0 0 60 100"
              className="relative h-20 w-14 sm:h-24 sm:w-16"
              aria-hidden="true"
            >
              <rect
                x="20" y="35" width="20" height="55" rx="3"
                fill="#f5d5e0"
                stroke="#d4a84b"
                strokeOpacity="0.4"
                strokeWidth="1"
              />
              <path
                d="M22 35 Q25 42, 20 45 Q24 50, 20 52"
                fill="none"
                stroke="#e8c878"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="30" y1="28" x2="30" y2="35"
                stroke="#f5e6e0"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <AnimatePresence>
                {candleLit && (
                  <motion.g
                    key="flame"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.3 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.2, y: 4 }}
                    transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
                    style={{ originX: '30px', originY: '28px' }}
                  >
                    <ellipse
                      cx="30" cy="20" rx="10" ry="14"
                      fill="#d4a84b"
                      opacity="0.3"
                    />
                    <path
                      d="M30 6 Q36 16, 34 22 Q32 28, 30 28 Q28 28, 26 22 Q24 16, 30 6Z"
                      fill="url(#flameGradClosing)"
                      className={reduced ? '' : 'animate-flicker'}
                      style={{ transformOrigin: '30px 28px' }}
                    />
                    <defs>
                      <linearGradient id="flameGradClosing" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fffdf8" />
                        <stop offset="40%" stopColor="#f6e0ae" />
                        <stop offset="100%" stopColor="#c9913c" />
                      </linearGradient>
                    </defs>
                  </motion.g>
                )}
              </AnimatePresence>
            </svg>
          </div>

          <span className="eyebrow transition-colors duration-300 group-hover:text-gold-300">
            {candleLit ? copy.candleLitHint : copy.candleHint}
          </span>
        </motion.button>

        <div className="mt-20 w-28 rule-gold" data-reveal />

        {/* Wish box */}
        <div className="mt-14 w-full max-w-lg text-center" data-reveal>
          <h3 className="font-serif text-xl text-petal-50 sm:text-2xl">
            {copy.wishBoxTitle}
          </h3>
          <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-300">
            {copy.wishBoxHint}
          </p>

          <AnimatePresence mode="wait">
            {!savedWish ? (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mt-8"
              >
                <textarea
                  value={wish}
                  onChange={(e) => setWish(e.target.value)}
                  placeholder={copy.wishBoxPlaceholder}
                  rows={3}
                  maxLength={280}
                  className="w-full resize-none rounded-xl border border-rose-600/30 bg-wine-100/80 bg-paper-grain px-5 py-4 text-center font-hand text-lg text-petal-50 placeholder:text-ink-400/50 focus:border-rose-500/50 focus:outline-none focus:ring-2 focus:ring-rose-500/30 sm:text-xl"
                />
                <motion.button
                  type="button"
                  onClick={saveWish}
                  disabled={!wish.trim()}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-4 rounded-full border border-rose-500/40 bg-wine-50/80 px-8 py-2.5 text-[0.72rem] uppercase tracking-[0.28em] text-petal-200 shadow-glow backdrop-blur-sm transition-colors hover:bg-wine-50 hover:text-gold-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {copy.wishBoxButton}
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="saved"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mt-8"
              >
                <div className="card-paper px-6 py-8 text-center">
                  <p className="font-hand text-xl leading-relaxed text-petal-50 sm:text-2xl">
                    "{savedWish}"
                  </p>
                </div>
                <p className="mt-4 text-[0.72rem] text-rose-300">
                  {copy.wishBoxSaved}
                </p>
                <button
                  type="button"
                  onClick={resetWish}
                  className="mt-3 text-[0.65rem] uppercase tracking-[0.22em] text-ink-400 underline-offset-2 hover:text-rose-300 hover:underline"
                >
                  {copy.wishBoxReset}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Signature */}
        <div className="mt-10 flex flex-col items-center gap-1" data-reveal>
          <div className="w-12 rule-gold" />
          <p className="font-hand text-base text-ink-300">{copy.signature}</p>
          <p className="font-script text-2xl text-gold-300 sm:text-3xl">
            {copy.signatureName}
          </p>
        </div>

        {/* Vintage Rotary Phone */}
        <div className="-mt-2" data-reveal>
          <RotaryPhone />
        </div>

        <p className="mt-16 text-[0.62rem] uppercase tracking-[0.35em] text-ink-400/50">
          {copy.footer}
        </p>
      </div>
    </Section>
  )
}

export default ClosingSection
