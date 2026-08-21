import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { hero } from '../content'
import { loadGsap } from '../lib/gsap'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { VinylPlayer } from './VinylPlayer'
import { CrescentMoon } from './ambient/CelestialBg'

/**
 * Section 1 — Landing.
 * Her name arrives letter by letter, then everything else settles in around it.
 */
export function Hero({ onBegin }) {
  const rootRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const root = rootRef.current
    if (!root) return

    let ctx
    let cancelled = false

    loadGsap().then((lib) => {
      if (!lib || cancelled || !rootRef.current) return
      const { gsap } = lib

      ctx = gsap.context(() => {
        const letters = gsap.utils.toArray('[data-letter]')
        const fades = gsap.utils.toArray('[data-hero-fade]')

        gsap.set(letters, { yPercent: 118, opacity: 0, rotate: 5 })
        gsap.set(fades, { opacity: 0, y: 18 })

        const tl = gsap.timeline({ delay: 0.25 })

        tl.to(letters, {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          duration: 1.15,
          ease: 'power3.out',
          stagger: 0.055,
        })
          .to(
            fades,
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: 'power2.out',
              stagger: 0.16,
            },
            '-=0.55',
          )
      }, rootRef)
    })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [reduced])

  const words = hero.name.split(' ')

  return (
    <section
      ref={rootRef}
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pt-28 pb-20"
    >
      <CrescentMoon />
      {/* Soft rose glow behind the name — replaces fairy lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[45%] -z-10 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/10 blur-[100px] animate-breathe"
      />
      {/* Secondary gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] -z-10 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-300/8 blur-[80px]"
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="eyebrow mb-8" data-hero-fade>
          {hero.eyebrow}
        </p>

        <h1
          id="hero-title"
          className="font-script text-[3.35rem] leading-[1.15] text-petal-50 sm:text-7xl md:text-8xl"
          style={{ textShadow: '0 0 60px rgba(184,64,96,0.25), 0 2px 4px rgba(0,0,0,0.3)' }}
        >
          <span className="sr-only">{hero.name}</span>
          <span aria-hidden="true" className="inline-flex flex-wrap justify-center gap-x-5">
            {words.map((word, wi) => (
              <span key={wi} className="inline-flex overflow-hidden pt-6 pb-[0.26em] -mb-[0.18em]">
                {Array.from(word).map((char, ci) => (
                  <span
                    key={ci}
                    data-letter
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>

        <div className="mt-5 flex flex-col items-center gap-6" data-hero-fade>
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-gold-300/40 sm:w-16" />
            <p className="font-serif text-base italic tracking-wide text-gold-300 sm:text-lg">
              {hero.subtitle}
            </p>
            <span className="h-px w-10 bg-gold-300/40 sm:w-16" />
          </div>
        </div>

        <p
          className="mt-9 max-w-md text-pretty text-[0.95rem] leading-relaxed text-ink-200"
          data-hero-fade
        >
          {hero.intro}
        </p>

        {/* Vinyl Player — click to play music */}
        <div className="mt-10" data-hero-fade>
          <VinylPlayer />
        </div>

        <motion.button
          type="button"
          onClick={onBegin}
          data-hero-fade
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group mt-10 flex flex-col items-center gap-3 rounded-full px-6 py-3 text-ink-300 transition-colors hover:text-gold-300"
        >
          <span className="eyebrow group-hover:text-gold-300">
            {hero.scrollPrompt}
          </span>
          <span
            aria-hidden="true"
            className={reduced ? '' : 'animate-bounce-soft'}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 4v14M6 13l6 6 6-6" />
            </svg>
          </span>
        </motion.button>
      </div>
    </section>
  )
}

export default Hero
