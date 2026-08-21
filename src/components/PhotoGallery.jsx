import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { gallery as copy } from '../content'
import { photos, lastPhoto } from '../photos'
import { refreshScrollTriggers } from '../lib/gsap'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { Section, SectionHeading } from './ui/Section'

/**
 * One polaroid. Front is the photograph, back is the memory note.
 * Cards have varied sizes for a modern, organic layout.
 */
function Polaroid({ photo, index, size, offsetY }) {
  const [flipped, setFlipped] = useState(false)
  const reduced = usePrefersReducedMotion()
  const hasBack = Boolean(photo.caption)

  const onLoad = useCallback(() => {
    refreshScrollTriggers()
  }, [])

  return (
    <div
      data-reveal
      className="flex justify-center"
      style={{ marginTop: offsetY ? `${offsetY}px` : undefined }}
    >
      <motion.button
        type="button"
        onClick={() => hasBack && setFlipped((v) => !v)}
        aria-pressed={hasBack ? flipped : undefined}
        aria-label={
          hasBack
            ? `${photo.alt}. ${flipped ? 'Showing the note' : copy.flipHint}`
            : photo.alt
        }
        className="group relative block w-full"
        style={{
          maxWidth: size === 'large' ? '18rem' : size === 'small' ? '12rem' : '14.5rem',
          perspective: '1200px',
        }}
        initial={false}
        animate={{ rotate: photo.rotation }}
        whileHover={reduced ? undefined : { rotate: 0, y: -12, scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 180, damping: 20 }}
      >
        {/* tape strip — different styles */}
        {index % 4 === 1 && (
          <span
            aria-hidden="true"
            className="absolute -top-3 left-1/2 z-20 h-6 w-14 -translate-x-1/2 -rotate-1 rounded-[2px] bg-gold-300/25 shadow-sm"
          />
        )}
        {index % 4 === 3 && (
          <span
            aria-hidden="true"
            className="absolute -top-2 right-4 z-20 h-5 w-10 rotate-3 rounded-[2px] bg-rose-400/25 shadow-sm"
          />
        )}

        <motion.div
          className="preserve-3d relative w-full"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {/* ---- front ---- */}
          <div className="backface-hidden rounded-sm bg-petal-50 p-2.5 pb-10 shadow-polaroid ring-1 ring-black/10">
            <div className="relative aspect-square w-full overflow-hidden bg-wine-100">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                onLoad={onLoad}
                className="h-full w-full object-cover"
                draggable="false"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-rose-500/8 via-transparent to-gold-300/8"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-center px-2">
              <span className="truncate font-hand text-[0.88rem] text-ink-600">
                {photo.date || photo.alt}
              </span>
            </div>
            {hasBack && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 right-2 text-[0.55rem] uppercase tracking-[0.2em] text-ink-600/0 transition-colors duration-300 group-hover:text-ink-600/60"
              >
                flip
              </span>
            )}
          </div>

          {/* ---- back ---- */}
          {hasBack && (
            <div
              className="backface-hidden absolute inset-0 flex flex-col rounded-sm bg-rose-50 bg-paper-grain p-4 shadow-polaroid ring-1 ring-black/10 overflow-y-auto"
              style={{ transform: 'rotateY(180deg)' }}
            >
              <span
                aria-hidden="true"
                className="mb-1 block font-serif text-xl leading-none text-gold-400"
              >
                "
              </span>
              <p className="text-pretty font-hand text-[0.85rem] leading-[1.45] text-ink-700">
                {photo.caption}
              </p>
              {photo.date && (
                <p className="mt-2 text-[0.5rem] uppercase tracking-[0.2em] text-ink-600 shrink-0">
                  {photo.date}
                </p>
              )}
            </div>
          )}
        </motion.div>
      </motion.button>
    </div>
  )
}

/**
 * Special landscape polaroid for the final photo.
 * Larger, wider, with a more somber tone.
 */
function LastPhotoPolaroid({ photo }) {
  const [flipped, setFlipped] = useState(false)
  const reduced = usePrefersReducedMotion()

  if (!photo) return null

  return (
    <div data-reveal className="mx-auto mt-16 max-w-lg">
      <motion.button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        aria-pressed={flipped}
        aria-label={`${photo.alt}. ${flipped ? 'Showing the note' : 'Tap to read the back'}`}
        className="group relative block w-full"
        style={{ perspective: '1200px' }}
        initial={false}
        animate={{ rotate: -1.5 }}
        whileHover={reduced ? undefined : { rotate: 0, y: -8, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 180, damping: 20 }}
      >
        {/* Tape */}
        <span
          aria-hidden="true"
          className="absolute -top-3 left-1/2 z-20 h-6 w-16 -translate-x-1/2 -rotate-1 rounded-[2px] bg-gold-300/30 shadow-sm"
        />

        <motion.div
          className="preserve-3d relative w-full"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {/* ---- front ---- */}
          <div className="backface-hidden rounded-sm bg-petal-50 p-3 pb-12 shadow-polaroid ring-1 ring-black/10">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-wine-100">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                draggable="false"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink-900/15 via-transparent to-rose-500/10"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex h-10 items-center justify-center px-3">
              <span className="font-hand text-[0.92rem] text-ink-600">
                {photo.date}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 right-3 text-[0.55rem] uppercase tracking-[0.2em] text-ink-600/0 transition-colors duration-300 group-hover:text-ink-600/60"
            >
              flip
            </span>
          </div>

          {/* ---- back ---- */}
          <div
            className="backface-hidden absolute inset-0 flex flex-col justify-center rounded-sm bg-rose-50 bg-paper-grain p-6 shadow-polaroid ring-1 ring-black/10"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <span
              aria-hidden="true"
              className="mb-2 block font-serif text-3xl leading-none text-gold-400"
            >
              "
            </span>
            <p className="text-pretty font-hand text-[1.1rem] leading-[1.5] text-ink-700">
              {photo.caption}
            </p>
            {photo.date && (
              <p className="mt-4 text-[0.6rem] uppercase tracking-[0.22em] text-ink-600">
                {photo.date}
              </p>
            )}
          </div>
        </motion.div>
      </motion.button>
    </div>
  )
}

/**
 * Section 3 — the scattered memory gallery.
 * Modern masonry-style layout with varied card sizes and offsets.
 * Ends with a special large landscape photo.
 */
export function PhotoGallery() {
  const revealRef = useScrollReveal({ y: 42, stagger: 0.08, scale: 0.95 })

  // Deterministic size+offset pattern for each card
  const layout = [
    { size: 'normal', offsetY: 0 },
    { size: 'large', offsetY: 24 },
    { size: 'small', offsetY: -8 },
    { size: 'normal', offsetY: 16 },
    { size: 'small', offsetY: -12 },
    { size: 'normal', offsetY: 28 },
    { size: 'large', offsetY: 4 },
    { size: 'normal', offsetY: -6 },
  ]

  return (
    <Section id="memories" labelledBy="memories-title">
      <div ref={revealRef}>
        <SectionHeading
          id="memories-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        {/* Scattered masonry layout */}
        <div className="mt-16 flex flex-wrap justify-center gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8">
          {photos.map((photo, i) => {
            const l = layout[i % layout.length]
            return (
              <Polaroid
                key={photo.id}
                photo={photo}
                index={i}
                size={l.size}
                offsetY={l.offsetY}
              />
            )
          })}
        </div>

        <p
          className="mt-14 text-center font-hand text-lg text-ink-300"
          data-reveal
        >
          {copy.flipHint}
        </p>

        {/* The last photo — special, larger, landscape */}
        {lastPhoto && <LastPhotoPolaroid photo={lastPhoto} />}
      </div>
    </Section>
  )
}

export default PhotoGallery
