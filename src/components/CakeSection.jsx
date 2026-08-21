import { useCallback, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cake as copy } from '../content'
import { celebrate } from '../lib/confetti'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Section, SectionHeading } from './ui/Section'

const EASE = [0.22, 1, 0.36, 1]

const CANDLE_ROWS = [11, 8]

function Candle({ lit, index }) {
  const reduced = usePrefersReducedMotion()
  const drift = (index % 5) - 2

  return (
    <span className="relative flex flex-col items-center">
      <AnimatePresence>
        {lit ? (
          <motion.span
            key="flame"
            aria-hidden="true"
            initial={false}
            exit={{ scaleY: 0.1, scaleX: 0.4, opacity: 0, y: 4 }}
            transition={{ duration: 0.28, ease: 'easeIn' }}
            className="absolute -top-[13px] h-[13px] w-[7px] origin-bottom"
          >
            <span
              className={`block h-full w-full ${reduced ? '' : 'animate-flicker'}`}
              style={{
                borderRadius: '50% 50% 45% 45% / 62% 62% 38% 38%',
                background:
                  'linear-gradient(to top, #c9913c 0%, #f6e0ae 55%, #fffdf8 100%)',
                boxShadow:
                  '0 0 9px 2px rgba(238,203,133,0.85), 0 0 22px 6px rgba(201,145,60,0.45)',
                animationDelay: `${index * 0.13}s`,
              }}
            />
          </motion.span>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {!lit ? (
          <span
            key="smoke"
            aria-hidden="true"
            className="pointer-events-none absolute -top-[10px] h-3 w-3 rounded-full bg-petal-200/50 blur-[3px]"
            style={{
              '--drift': `${drift * 5}px`,
              animation: reduced
                ? 'none'
                : `smoke-puff 1.5s ease-out ${index * 0.045}s 1 forwards`,
              opacity: 0,
            }}
          />
        ) : null}
      </AnimatePresence>

      <span
        aria-hidden="true"
        className="h-[3px] w-[1.5px] rounded-full bg-petal-100/80"
      />
      <span
        aria-hidden="true"
        className="h-[26px] w-[6px] rounded-t-[2px] sm:h-[30px] sm:w-[7px]"
        style={{
          backgroundImage:
            index % 2 === 0
              ? 'repeating-linear-gradient(135deg, #fdf0f4 0 3px, #b84060 3px 6px)'
              : 'repeating-linear-gradient(135deg, #f5d5e0 0 3px, #6b1d35 3px 6px)',
          boxShadow: 'inset -1px 0 0 rgba(245,213,224,0.15)',
        }}
      />
    </span>
  )
}

/**
 * A cake tier. Candles render INSIDE the tier on top of the frosting,
 * with a negative margin so they visually sit on the surface.
 */
function Tier({ rem, vw, height, body, candleIndices, lit }) {
  const drips = Math.max(6, Math.round((rem * 16) / 24))

  return (
    <div
      className="relative flex flex-col items-center"
      style={{ width: `min(${rem}rem, ${vw}vw)` }}
    >
      {/* The tier body */}
      <div
        className="relative w-full rounded-t-[10px]"
        style={{ height, background: body }}
      >
        {/* Frosting cap */}
        <div className="absolute inset-x-0 top-0 h-[42%] rounded-t-[10px] bg-petal-100/90" />

        {/* Frosting drips */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 flex justify-between px-1"
          style={{ top: 'calc(42% - 6px)' }}
        >
          {Array.from({ length: drips }, (_, i) => (
            <span
              key={i}
              className="rounded-full bg-petal-100/90"
              style={{
                width: '11px',
                height: i % 3 === 0 ? '15px' : i % 2 === 0 ? '10px' : '19px',
              }}
            />
          ))}
        </div>

        {/* Sprinkles */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-2 h-6">
          {Array.from({ length: Math.max(4, Math.round(rem / 1.6)) }, (_, i) => (
            <span
              key={i}
              className="absolute h-[7px] w-[2.5px] rounded-full"
              style={{
                left: `${8 + ((i * 37) % 84)}%`,
                top: `${(i % 3) * 30}%`,
                background: ['#d4a84b', '#b84060', '#6b1d35'][i % 3],
                opacity: 0.7,
                transform: `rotate(${(i % 4) * 28 - 40}deg)`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Candles sitting ON TOP of this tier (negative margin pulls them up) */}
      {candleIndices && (
        <div
          className="absolute left-1/2 flex items-end justify-center -translate-x-1/2"
          style={{
            top: 0,
            transform: 'translateX(-50%) translateY(-70%)',
          }}
        >
          <div className="flex items-end justify-center gap-[6px] sm:gap-[9px]">
            {candleIndices.map((i) => (
              <Candle key={i} index={i} lit={lit} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Section 4 — the cake.
 * Tap it to blow the candles out: flames drop, smoke rises,
 * confetti goes up, and the birthday message unfolds underneath.
 */
export function CakeSection() {
  const [state, setState] = useState('lit')
  const reduced = usePrefersReducedMotion()
  const revealRef = useScrollReveal({ y: 34 })

  const lit = state === 'lit'

  const blow = useCallback(() => {
    if (state !== 'lit') return
    setState('blowing')
    celebrate({ reduced })
    window.setTimeout(() => setState('out'), reduced ? 120 : 780)
  }, [state, reduced])

  const relight = useCallback(() => setState('lit'), [])

  // Assign candle rows to tiers (top 2 tiers get candles, base is plain)
  const rows = useMemo(() => {
    let offset = 0
    return CANDLE_ROWS.map((count) => {
      const row = Array.from({ length: count }, (_, i) => offset + i)
      offset += count
      return row
    })
  }, [])

  const buttonLabel =
    state === 'lit'
      ? copy.buttonLabel
      : state === 'blowing'
        ? copy.blowingLabel
        : copy.doneLabel

  return (
    <Section id="cake" labelledBy="cake-title">
      <div ref={revealRef} className="flex flex-col items-center">
        <SectionHeading
          id="cake-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <AnimatePresence>
          {lit ? (
            <motion.p
              key="wish-prompt"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8 }}
              className={`mt-10 font-hand text-xl text-gold-300 ${
                reduced ? '' : 'animate-breathe'
              }`}
            >
              {copy.wishPrompt}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={blow}
          disabled={!lit}
          aria-label={lit ? copy.buttonLabel : copy.revealTitle}
          data-reveal
          whileHover={lit && !reduced ? { scale: 1.02, y: -4 } : undefined}
          whileTap={lit ? { scale: 0.99 } : undefined}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative mt-10 flex cursor-pointer flex-col items-center rounded-xl px-6 py-4 disabled:cursor-default"
        >
          {/* Warm glow behind cake */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-4 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-gold-300/25 blur-3xl"
            animate={{ opacity: lit ? 1 : 0.15, scale: lit ? 1 : 0.8 }}
            transition={{ duration: 1.2, ease: EASE }}
          />

          <div className="flex flex-col items-center" style={{ paddingTop: '40px' }}>
            {/* Top tier + its candles */}
            <Tier
              rem={14.5}
              vw={54}
              height="3.4rem"
              body="#b84060"
              candleIndices={rows[0]}
              lit={lit}
            />

            {/* Middle tier + its candles */}
            <Tier
              rem={18.5}
              vw={68}
              height="3.6rem"
              body="#d46080"
              candleIndices={rows[1]}
              lit={lit}
            />

            {/* Base tier — no candles */}
            <Tier rem={22} vw={80} height="4rem" body="#942d4a" />

            {/* Cake plate */}
            <div
              aria-hidden="true"
              className="h-[10px] rounded-b-[999px] rounded-t-sm bg-gradient-to-b from-ink-600 to-ink-700 shadow-md"
              style={{ width: 'min(24rem, 88vw)' }}
            />
            <div
              aria-hidden="true"
              className="h-3 rounded-b-[999px] bg-ink-700/40 blur-[2px]"
              style={{ width: 'min(19rem, 70vw)' }}
            />
          </div>
        </motion.button>

        <motion.button
          type="button"
          onClick={state === 'out' ? relight : blow}
          disabled={state === 'blowing'}
          data-reveal
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-12 rounded-full border border-rose-500/50 bg-wine-50/80 px-8 py-3 font-sans text-[0.72rem] uppercase tracking-[0.3em] text-petal-200 shadow-glow backdrop-blur-sm transition-colors hover:bg-wine-50 hover:text-gold-300 disabled:opacity-60"
        >
          {buttonLabel}
        </motion.button>

        <AnimatePresence>
          {state === 'out' ? (
            <motion.article
              key="wish"
              initial={
                reduced ? { opacity: 0 } : { opacity: 0, scaleY: 0.4, y: -18 }
              }
              animate={{ opacity: 1, scaleY: 1, y: 0 }}
              exit={{ opacity: 0, scaleY: 0.5, y: -12 }}
              transition={{ duration: 1.15, ease: EASE }}
              style={{ originY: 0 }}
              className="card-paper mt-14 w-full max-w-2xl px-7 py-12 text-center sm:px-14 sm:py-16"
            >
              <motion.h3
                className="font-script text-4xl text-petal-50 sm:text-5xl"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
              >
                {copy.revealTitle}
              </motion.h3>

              <motion.div
                className="mx-auto mt-7 w-24 rule-gold"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.55 }}
              />

              <div className="mt-8 space-y-6 text-left">
                {copy.revealBody.map((paragraph, i) => (
                  <motion.p
                    key={i}
                    className="prose-letter text-pretty"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1,
                      delay: 0.7 + i * 0.3,
                      ease: EASE,
                    }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>
            </motion.article>
          ) : null}
        </AnimatePresence>
      </div>
    </Section>
  )
}

export default CakeSection
