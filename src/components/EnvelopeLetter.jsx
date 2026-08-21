import { useCallback, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { envelope as copy } from '../content'
import { loadGsap } from '../lib/gsap'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Section, SectionHeading } from './ui/Section'
import { useScrollReveal } from '../hooks/useScrollReveal'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Section 2 — The envelope and the letter.
 *
 * Three states: `closed` → `opening` (flap swings back, the folded paper rises
 * out) → `open` (the letter unfolds into a readable card). If GSAP is missing we
 * jump straight to `open`, which is still a complete experience.
 */
export function EnvelopeLetter() {
  const [state, setState] = useState('closed')
  const revealRef = useScrollReveal({ y: 30 })
  const reduced = usePrefersReducedMotion()

  const flapRef = useRef(null)
  const sliverRef = useRef(null)
  const sealRef = useRef(null)

  const open = useCallback(async () => {
    if (state !== 'closed') return
    setState('opening')

    if (reduced) {
      setState('open')
      return
    }

    const lib = await loadGsap()
    if (!lib) {
      setState('open')
      return
    }

    const { gsap } = lib
    const tl = gsap.timeline({ onComplete: () => setState('open') })

    tl.to(sealRef.current, {
      scale: 0,
      rotate: -45,
      opacity: 0,
      duration: 0.42,
      ease: 'back.in(2)',
    })
      .to(
        flapRef.current,
        {
          rotateX: -174,
          duration: 1,
          ease: 'power2.inOut',
        },
        '-=0.1',
      )
      .set(flapRef.current, { zIndex: 5 }, '-=0.62')
      .to(
        sliverRef.current,
        {
          y: '-78%',
          rotate: -1.5,
          duration: 0.95,
          ease: 'power2.out',
        },
        '-=0.42',
      )
      .to(
        sliverRef.current,
        { opacity: 0, duration: 0.35, ease: 'power1.in' },
        '-=0.22',
      )
  }, [state, reduced])

  const opened = state === 'open'

  return (
    <Section id="letter" labelledBy="letter-title">
      <div ref={revealRef} className="flex flex-col items-center">
        <SectionHeading
          id="letter-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
        />

        {/* ---------------- The envelope ---------------- */}
        <motion.div
          className="relative mt-14 flex w-full justify-center"
          data-reveal
          animate={
            opened
              ? { scale: 0.66, y: -6, opacity: 0.55 }
              : { scale: 1, y: 0, opacity: 1 }
          }
          transition={{ duration: 1.1, ease: EASE, delay: opened ? 0.15 : 0 }}
        >
          <motion.button
            type="button"
            onClick={open}
            disabled={state !== 'closed'}
            aria-label={copy.openLabel}
            aria-expanded={opened}
            whileHover={state === 'closed' ? { scale: 1.025, y: -4 } : undefined}
            whileTap={state === 'closed' ? { scale: 0.985 } : undefined}
            className="relative block w-[19rem] max-w-full cursor-pointer rounded-xl disabled:cursor-default sm:w-[23rem]"
            style={{ perspective: '1400px' }}
          >
            <div className="relative w-full" style={{ aspectRatio: '1.55 / 1' }}>
              {/* warm rose glow under the envelope */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 -z-10 rounded-[50%] bg-rose-500/20 blur-2xl"
              />

              {/* back panel — dark envelope */}
              <div
                className="absolute inset-0 rounded-md border border-rose-600/30 bg-wine-50 bg-paper-grain shadow-letter"
                style={{ zIndex: 10 }}
              />

              {/* the folded letter, hidden inside */}
              <div
                ref={sliverRef}
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[74%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-[3px] border border-rose-600/20 bg-petal-50 shadow-md will-change-transform"
                style={{ zIndex: 15 }}
              >
                <div className="absolute inset-x-0 top-1/3 h-px bg-ink-400/20" />
                <div className="absolute inset-x-0 top-2/3 h-px bg-ink-400/20" />
                <div className="flex h-full flex-col justify-center gap-[7px] px-6 opacity-45">
                  {[92, 76, 84, 60].map((w, i) => (
                    <span
                      key={i}
                      className="block h-[2px] rounded-full bg-ink-400/30"
                      style={{ width: `${w}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* front pocket — darker wine tone */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-wine-50 to-wine-100 bg-paper-grain"
                style={{
                  zIndex: 20,
                  clipPath: 'polygon(0% 0%, 50% 56%, 100% 0%, 100% 100%, 0% 100%)',
                  borderRadius: '6px',
                }}
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 155 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                style={{ zIndex: 21 }}
              >
                <path
                  d="M0 0 L77.5 56 L155 0"
                  fill="none"
                  stroke="#d4a84b"
                  strokeOpacity="0.35"
                  strokeWidth="0.6"
                />
                <path
                  d="M0 100 L77.5 58 L155 100"
                  fill="none"
                  stroke="#d4a84b"
                  strokeOpacity="0.2"
                  strokeWidth="0.6"
                />
              </svg>

              {/* the flap */}
              <div
                ref={flapRef}
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-wine-50 to-rose-600/40 bg-paper-grain will-change-transform"
                style={{
                  zIndex: 30,
                  clipPath: 'polygon(0% 0%, 100% 0%, 50% 56%)',
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'visible',
                }}
              />

              {/* addressing */}
              <div
                className="absolute inset-x-0 bottom-[13%] flex flex-col items-center gap-1"
                style={{ zIndex: 24 }}
              >
                <span className="font-script text-3xl leading-none text-petal-100 sm:text-4xl">
                  {copy.addressedTo}
                </span>
                <span className="font-hand text-[0.82rem] text-petal-200/70">
                  {copy.addressLine}
                </span>
              </div>

              {/* wax seal — gold on dark */}
              <div
                ref={sealRef}
                aria-hidden="true"
                className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 will-change-transform"
                style={{ zIndex: 40 }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-500 shadow-[0_4px_12px_-3px_rgba(20,4,11,0.7)] sm:h-14 sm:w-14">
                  <div className="flex h-[85%] w-[85%] items-center justify-center rounded-full border border-petal-100/30">
                    <span className="font-script text-2xl text-petal-50 sm:text-[1.7rem]">
                      {copy.sealInitial}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.button>
        </motion.div>

        {/* tap hint */}
        <AnimatePresence>
          {state === 'closed' ? (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className={`eyebrow mt-9 ${reduced ? '' : 'animate-breathe'}`}
            >
              {copy.hint}
            </motion.p>
          ) : null}
        </AnimatePresence>

        {/* ---------------- The letter — light card on dark bg ---------------- */}
        <AnimatePresence>
          {opened ? (
            <motion.article
              key="letter"
              initial={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, scaleY: 0.32, scaleX: 0.86, y: -30 }
              }
              animate={{ opacity: 1, scaleY: 1, scaleX: 1, y: 0 }}
              transition={{ duration: 1.25, ease: EASE }}
              style={{ originY: 0 }}
              className="mt-2 w-full max-w-2xl rounded-2xl border border-gold-300/40 bg-petal-50 bg-paper-grain px-7 py-12 shadow-letter sm:px-14 sm:py-16"
            >
              <motion.div
                initial={reduced ? false : { rotate: 0 }}
                animate={{ rotate: -0.5 }}
                transition={{ duration: 1.4, ease: EASE, delay: 0.4 }}
              >
                <motion.p
                  className="font-script text-4xl text-ink-700 sm:text-5xl"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
                >
                  {copy.letterGreeting}
                </motion.p>

                <div className="mt-8 space-y-6">
                  {copy.letterBody.map((paragraph, i) => (
                    <motion.p
                      key={i}
                      className="text-pretty font-serif text-[1.02rem] leading-[1.95] text-ink-600 sm:text-[1.12rem]"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 1,
                        delay: 0.75 + i * 0.28,
                        ease: EASE,
                      }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  className="mt-11 flex flex-col items-end gap-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1.5 }}
                >
                  <span className="font-hand text-lg text-ink-500">
                    {copy.letterSignoff}
                  </span>
                  <span className="font-script text-3xl text-gold-500">
                    {copy.sealInitial}
                  </span>
                </motion.div>
              </motion.div>
            </motion.article>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {opened ? (
            <motion.p
              key="continue"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 2 }}
              className="eyebrow mt-12"
            >
              {copy.continueHint}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </Section>
  )
}

export default EnvelopeLetter
