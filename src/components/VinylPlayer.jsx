import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useBackgroundMusic } from '../hooks/useBackgroundMusic'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Interactive vinyl record player.
 *
 * The music itself lives in `lib/audio.js`, shared with the floating toggle, so
 * the two controls can never play the same song over each other. This component
 * only owns the choreography:
 *
 * - `idle`    — record still, tone arm parked off to the side
 * - `cueing`  — arm swinging down; music starts when it lands
 * - `lifting` — arm swinging back up while the sound fades out
 *
 * `playing` comes from the shared source, so the arm stays down even if the
 * music was started from the floating toggle instead of from here.
 */
export function VinylPlayer() {
  const [phase, setPhase] = useState('idle')
  const reduced = usePrefersReducedMotion()
  const { playing, play, pause } = useBackgroundMusic()
  const timerRef = useRef(null)

  // Don't leave a timer running if the section unmounts mid-cue.
  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const busy = phase === 'cueing' || phase === 'lifting'

  // The arm rests on the record whenever sound is (or is about to be) coming out.
  const armDown = playing || phase === 'cueing'
  const spinning = !reduced && armDown

  const handleToggle = useCallback(() => {
    if (busy) return

    if (playing) {
      setPhase('lifting')
      pause()
      timerRef.current = window.setTimeout(
        () => setPhase('idle'),
        reduced ? 100 : 650,
      )
      return
    }

    // Let the arm travel first, then drop the needle — the sound should arrive
    // when the stylus lands, not before it.
    setPhase('cueing')
    timerRef.current = window.setTimeout(
      async () => {
        // Either way the cue is over; `playing` from the shared source decides
        // whether the arm stays down.
        await play()
        setPhase('idle')
      },
      reduced ? 100 : 700,
    )
  }, [busy, playing, play, pause, reduced])

  const actionLabel = playing ? 'Pause the song' : 'Play the song'

  return (
    <div className="relative flex flex-col items-center">
      {/* Turntable — the record itself is the primary target. */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={busy}
        aria-pressed={playing}
        aria-label={actionLabel}
        className="group relative rounded-2xl"
        style={{ width: 'min(340px, 80vw)', aspectRatio: '1 / 1' }}
      >
        {/* Wooden base */}
        <div
          className="absolute inset-0 rounded-2xl transition-shadow group-hover:shadow-vinyl"
          style={{
            background: 'linear-gradient(145deg, #3d1a1a 0%, #2a1010 50%, #1f0c0c 100%)',
            boxShadow: '0 20px 60px -15px rgba(0,0,0,0.7), inset 0 1px 0 rgba(212,168,75,0.1)',
          }}
        />

        {/* Platter ring */}
        <div
          className="absolute rounded-full"
          style={{
            inset: '8%',
            background: 'radial-gradient(circle, #1a1a1a 0%, #111 60%, #0a0a0a 100%)',
            boxShadow: 'inset 0 0 30px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.4)',
          }}
        />

        {/* The vinyl record */}
        <motion.div
          className="absolute rounded-full"
          style={{ inset: '12%' }}
          initial={false}
          animate={phase === 'cueing' ? { scale: [0.97, 1.01, 1] } : { scale: 1 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div
            className={`h-full w-full rounded-full ${spinning ? 'animate-spin-vinyl' : ''}`}
            style={{
              background: `
                radial-gradient(circle,
                  transparent 18%,
                  #1a1a1a 18.5%,
                  #222 19%,
                  #1a1a1a 19.5%,
                  transparent 20%,
                  transparent 22%,
                  rgba(40,40,40,0.3) 22.5%,
                  transparent 23%,
                  transparent 28%,
                  rgba(40,40,40,0.2) 28.5%,
                  transparent 29%,
                  transparent 35%,
                  rgba(40,40,40,0.25) 35.5%,
                  transparent 36%,
                  transparent 42%,
                  rgba(40,40,40,0.15) 42.5%,
                  transparent 43%,
                  transparent 50%,
                  rgba(40,40,40,0.2) 50.5%,
                  transparent 51%,
                  transparent 58%,
                  rgba(40,40,40,0.25) 58.5%,
                  transparent 59%,
                  transparent 66%,
                  rgba(40,40,40,0.15) 66.5%,
                  transparent 67%,
                  transparent 74%,
                  rgba(40,40,40,0.2) 74.5%,
                  transparent 75%,
                  transparent 82%,
                  rgba(40,40,40,0.25) 82.5%,
                  transparent 83%,
                  transparent 90%,
                  rgba(40,40,40,0.15) 90.5%,
                  transparent 91%,
                  #1a1a1a 100%
                )
              `,
              boxShadow: '0 0 15px rgba(0,0,0,0.5), inset 0 0 40px rgba(0,0,0,0.3)',
            }}
          >
            {/* Light reflection on vinyl */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 40%, rgba(255,255,255,0.02) 60%, transparent 100%)',
              }}
            />

            {/* Label */}
            <div
              className="absolute flex items-center justify-center rounded-full"
              style={{
                inset: '28%',
                background: 'linear-gradient(145deg, #b84060 0%, #942d4a 40%, #7a2040 100%)',
                boxShadow: 'inset 0 1px 3px rgba(255,255,255,0.15), 0 2px 8px rgba(0,0,0,0.4)',
              }}
            >
              <div className="flex flex-col items-center gap-0.5">
                <span
                  className="font-script leading-none text-petal-50"
                  style={{ fontSize: 'min(1.4rem, 5vw)' }}
                >
                  Amalia
                </span>
                <span
                  className="font-sans uppercase leading-none tracking-[0.2em] text-petal-100/60"
                  style={{ fontSize: 'min(0.45rem, 1.8vw)' }}
                >
                  19 · vinyl
                </span>
              </div>

              {/* Spindle hole */}
              <div
                className="absolute rounded-full bg-maroon-300"
                style={{
                  width: 'min(10px, 3vw)',
                  height: 'min(10px, 3vw)',
                  boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.6)',
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* Tone arm */}
        <div
          className="absolute"
          style={{
            right: '6%',
            top: '8%',
            width: '30%',
            height: '55%',
            transformOrigin: '85% 8%',
          }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 120 200"
            className="h-full w-full"
            style={{
              transformOrigin: '85% 8%',
              transform: armDown ? 'rotate(0deg)' : 'rotate(-30deg)',
              transition: reduced
                ? 'none'
                : 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Arm pivot base */}
            <circle cx="102" cy="16" r="10" fill="#2a2a2a" stroke="#444" strokeWidth="1" />
            <circle cx="102" cy="16" r="4" fill="#333" />

            {/* Arm body */}
            <line x1="100" y1="20" x2="30" y2="170" stroke="#555" strokeWidth="4" strokeLinecap="round" />
            <line x1="100" y1="20" x2="30" y2="170" stroke="#777" strokeWidth="2" strokeLinecap="round" />

            {/* Headshell */}
            <rect x="18" y="165" width="24" height="14" rx="3" fill="#444" stroke="#555" strokeWidth="0.8" />

            {/* Cartridge */}
            <rect x="22" y="178" width="16" height="8" rx="1" fill="#333" />

            {/* Stylus */}
            <line x1="30" y1="186" x2="30" y2="195" stroke="#d4a84b" strokeWidth="1.5" strokeLinecap="round" />

            {/* Counterweight */}
            <circle cx="110" cy="12" r="6" fill="#3a3a3a" stroke="#4a4a4a" strokeWidth="0.8" />
          </svg>
        </div>

        {/* Power LED */}
        <div
          className="absolute rounded-full"
          aria-hidden="true"
          style={{
            left: '6%',
            bottom: '8%',
            width: '6px',
            height: '6px',
            background: playing ? '#d4a84b' : '#444',
            boxShadow: playing ? '0 0 8px 2px rgba(212,168,75,0.6)' : 'none',
            transition: 'all 0.5s ease',
          }}
        />
      </button>

      {/* Secondary control, for anyone who doesn't realise the record is tappable. */}
      <motion.button
        type="button"
        onClick={handleToggle}
        disabled={busy}
        aria-pressed={playing}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-8 flex items-center gap-3 rounded-full border border-rose-500/40 bg-wine-50/80 px-7 py-3 font-sans text-[0.72rem] uppercase tracking-[0.3em] text-petal-200 shadow-glow backdrop-blur-sm transition-colors hover:bg-wine-50 hover:text-gold-300 disabled:opacity-50"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          {playing ? (
            <>
              <rect x="5" y="4" width="5" height="16" rx="1" />
              <rect x="14" y="4" width="5" height="16" rx="1" />
            </>
          ) : (
            <path d="M8 5v14l11-7z" />
          )}
        </svg>
        <span>{playing ? 'Pause' : 'Play'}</span>
      </motion.button>

      {/* Now playing indicator */}
      <AnimatePresence>
        {playing && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-4 flex items-center gap-2 font-hand text-sm text-rose-300"
          >
            <span className="flex gap-[3px]" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="inline-block w-[3px] rounded-full bg-rose-400"
                  animate={reduced ? { height: 8 } : { height: [4, 10, 6, 12, 4] }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: 1, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }
                  }
                />
              ))}
            </span>
            Now playing…
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default VinylPlayer
