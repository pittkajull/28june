import { useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { apology as copy } from '../content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Section, SectionHeading } from './ui/Section'
import { HorizonGlow } from './ambient/CelestialBg'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Section 6 — The Apology.
 * A subdued, intimate section with dimmer lighting.
 */
export function ApologySection() {
  const [unlocked, setUnlocked] = useState(false)
  const reduced = usePrefersReducedMotion()
  const revealRef = useScrollReveal({ y: 30 })

  const unlock = useCallback(() => {
    if (unlocked) return
    setUnlocked(true)
  }, [unlocked])

  return (
    <Section id="apology" labelledBy="apology-title" tone="dim" className="relative overflow-hidden">
      <HorizonGlow position="top" color="gold" />
      <div ref={revealRef} className="flex flex-col items-center">
        <SectionHeading
          id="apology-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
        />

        <AnimatePresence mode="wait">
          {!unlocked ? (
            <motion.button
              key="lock"
              type="button"
              onClick={unlock}
              aria-label={copy.unlockLabel}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -10 }}
              transition={{ duration: 0.7, ease: EASE }}
              whileHover={reduced ? undefined : { scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="group mt-16 flex flex-col items-center gap-5"
            >
              <div className="relative">
                <div className="absolute -inset-6 rounded-full bg-rose-500/15 blur-xl transition-opacity duration-500 group-hover:bg-rose-500/30" />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-rose-500/40 bg-wine-50/90 bg-paper-grain shadow-glow-rose backdrop-blur-sm transition-colors duration-500 group-hover:border-rose-400/60">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-8 w-8 text-rose-300 transition-transform duration-500 group-hover:scale-110"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
              </div>
              <span className="eyebrow group-hover:text-rose-300 transition-colors duration-300">
                {copy.lockHint}
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="letter"
              initial={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, scaleY: 0.35, scaleX: 0.9, y: -20 }
              }
              animate={{ opacity: 1, scaleY: 1, scaleX: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE }}
              style={{ originY: 0 }}
              className="card-paper mt-14 w-full max-w-2xl px-7 py-12 sm:px-14 sm:py-16"
            >
              <motion.div
                className="mb-6 flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-500/25">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 text-rose-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 9.9-1" />
                  </svg>
                </div>
                <span className="font-hand text-sm text-rose-300">
                  {copy.unlockedHint}
                </span>
              </motion.div>

              <motion.div
                initial={reduced ? false : { rotate: 0 }}
                animate={{ rotate: -0.4 }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
              >
                <div className="space-y-6">
                  {copy.body.map((paragraph, i) => (
                    <motion.p
                      key={i}
                      className="prose-letter text-pretty"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 1,
                        delay: 0.55 + i * 0.3,
                        ease: EASE,
                      }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  )
}

export default ApologySection
