import { useCallback, useRef } from 'react'
import { Hero } from './components/Hero'
import { EnvelopeLetter } from './components/EnvelopeLetter'
import { PhotoGallery } from './components/PhotoGallery'
import { CakeSection } from './components/CakeSection'
import { WishCards } from './components/WishCards'

import { ApologySection } from './components/ApologySection'
import { ClosingSection } from './components/ClosingSection'
import { FloatingPetals } from './components/ambient/FloatingPetals'
import { CelestialBg } from './components/ambient/CelestialBg'
import { MusicToggle } from './components/ui/MusicToggle'
import { ErrorBoundary } from './components/ui/ErrorBoundary'

/**
 * The entire birthday experience, assembled as a vertical scroll.
 */
export default function App() {
  const scrollRef = useRef(null)

  const scrollToLetter = useCallback(() => {
    const el = document.getElementById('letter')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <div ref={scrollRef} className="relative min-h-screen">
      <CelestialBg />
      <FloatingPetals count={28} />
      <MusicToggle />

      <main>
        <ErrorBoundary
          fallback={
            <section className="flex min-h-[60svh] items-center justify-center px-5">
              <p className="text-center font-serif text-lg text-ink-200">
                Something went wrong here, but the rest of the letter is still waiting for you.
              </p>
            </section>
          }
        >
          <Hero onBegin={scrollToLetter} />
        </ErrorBoundary>

        <ErrorBoundary>
          <EnvelopeLetter />
        </ErrorBoundary>

        <ErrorBoundary>
          <PhotoGallery />
        </ErrorBoundary>

        <ErrorBoundary>
          <CakeSection />
        </ErrorBoundary>

        <ErrorBoundary>
          <WishCards />
        </ErrorBoundary>



        <ErrorBoundary>
          <ApologySection />
        </ErrorBoundary>

        <ErrorBoundary>
          <ClosingSection />
        </ErrorBoundary>
      </main>
    </div>
  )
}
