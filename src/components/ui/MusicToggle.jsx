import { motion, AnimatePresence } from 'framer-motion'
import { audio as audioCopy } from '../../content'
import { useBackgroundMusic } from '../../hooks/useBackgroundMusic'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

/**
 * Background music, off by default and opt-in only.
 *
 * Shares one audio source with the vinyl player (see `lib/audio.js`), so this
 * button reflects the record's state too — and vice versa. Renders nothing
 * until a track has actually been found at /music/theme.mp3.
 */
export function MusicToggle() {
  const { available, playing, toggle } = useBackgroundMusic()
  const reduced = usePrefersReducedMotion()

  if (available !== true) return null

  const label = playing ? audioCopy.offLabel : audioCopy.onLabel

  return (
    <div className="fixed bottom-5 right-4 z-50 sm:bottom-7 sm:right-7">
      <motion.button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={label}
        title={label}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="group flex h-12 w-12 items-center justify-center rounded-full border border-rose-500/40 bg-wine-50/85 shadow-glow backdrop-blur-sm transition-colors hover:bg-wine-50"
      >
        <AnimatePresence mode="wait" initial={false}>
          {playing ? (
            <motion.span
              key="bars"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              className="flex items-end gap-[3px]"
              aria-hidden="true"
            >
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className="w-[3px] rounded-full bg-gold-300"
                  animate={reduced ? { height: 11 } : { height: [5, 15, 8, 17, 6] }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : {
                          duration: 1.15,
                          repeat: Infinity,
                          delay: i * 0.13,
                          ease: 'easeInOut',
                        }
                  }
                />
              ))}
            </motion.span>
          ) : (
            <motion.svg
              key="note"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              viewBox="0 0 24 24"
              className="h-5 w-5 text-gold-300"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M9 17.5a2.5 2.5 0 1 1-2.5-2.5c.34 0 .67.07.97.2V6.3l9-2.3v2.06l-7 1.79v7.65Z" />
              <path d="M18 13.2a2.3 2.3 0 1 1-1.6-2.19V8.6l1.6-.41v5.01Z" opacity=".55" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}

export default MusicToggle
