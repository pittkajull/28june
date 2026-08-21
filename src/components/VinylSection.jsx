import { useEffect } from 'react'
import { VinylPlayer } from './VinylPlayer'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useBackgroundMusic } from '../hooks/useBackgroundMusic'
import { refreshScrollTriggers } from '../lib/gsap'
import { Section, SectionHeading } from './ui/Section'
import { vinyl as copy } from '../content'

/**
 * Section that houses the interactive vinyl record player.
 * Sits between the wish cards and the apology section.
 *
 * The whole section is optional: if no song has been added at
 * /public/music/theme.mp3 it renders nothing, rather than inviting a tap that
 * can't play anything.
 */
export function VinylSection() {
  const { available } = useBackgroundMusic()
  const present = available === true
  const revealRef = useScrollReveal({ y: 34, enabled: present })

  // Mounting a whole section changes every later scroll position.
  useEffect(() => {
    if (present) refreshScrollTriggers()
  }, [present])

  if (!present) return null

  return (
    <Section id="vinyl" labelledBy="vinyl-title">
      <div ref={revealRef} className="flex flex-col items-center">
        <SectionHeading
          id="vinyl-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <div className="mt-14" data-reveal>
          <VinylPlayer />
        </div>
      </div>
    </Section>
  )
}

export default VinylSection
