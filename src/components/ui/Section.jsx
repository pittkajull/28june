import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

/**
 * Section shell: consistent vertical rhythm plus Framer Motion entrance.
 */
export function Section({
  id,
  children,
  className = '',
  innerClassName = '',
  tone = 'default',
  full = false,
  as: Tag = 'section',
  labelledBy,
}) {
  const reduced = usePrefersReducedMotion()

  const tones = {
    default: '',
    dim: 'bg-gradient-to-b from-transparent via-ink-800/40 to-transparent',
    close: 'bg-gradient-to-b from-transparent via-rose-600/15 to-transparent',
  }

  const MotionTag = motion[Tag] ?? motion.section

  return (
    <MotionTag
      id={id}
      aria-labelledby={labelledBy}
      className={`relative isolate w-full ${
        full ? 'min-h-[100svh]' : 'py-24 sm:py-32'
      } ${tones[tone] ?? ''} ${className}`}
      initial={reduced ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={`section-shell ${innerClassName}`}>{children}</div>
    </MotionTag>
  )
}

/** Small stacked heading used at the top of most sections. */
export function SectionHeading({ eyebrow, title, subtitle, id, align = 'center' }) {
  const alignment =
    align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <header className={`flex flex-col ${alignment} gap-4`}>
      {eyebrow ? (
        <p className="eyebrow" data-reveal>
          {eyebrow}
        </p>
      ) : null}
      <h2 id={id} className="heading-serif text-balance" data-reveal>
        {title}
      </h2>
      <div className="w-28 rule-gold" data-reveal />
      {subtitle ? (
        <p
          className="max-w-xl text-pretty text-[0.97rem] leading-relaxed text-ink-200"
          data-reveal
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  )
}

export default Section
