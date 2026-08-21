import { useEffect, useRef } from 'react'
import { loadGsap } from '../lib/gsap'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Scroll-triggered reveal for a container's children.
 *
 * Attach the returned ref to a wrapper, then mark the pieces you want revealed
 * with `data-reveal`. Children are hidden only once GSAP has loaded, so if it
 * never does, everything simply renders visible.
 *
 * @param {object} options
 * @param {string} [options.selector='[data-reveal]'] children to animate
 * @param {number} [options.y=34] px to travel upward into place
 * @param {number} [options.duration=0.95]
 * @param {number} [options.stagger=0.14]
 * @param {number} [options.scale] optional starting scale
 * @param {string} [options.start='top 82%'] ScrollTrigger start
 * @param {boolean} [options.once=true]
 * @param {boolean} [options.enabled=true] set false while the container isn't
 *   rendered yet; flipping it to true re-runs the setup once the node exists
 */
export function useScrollReveal({
  selector = '[data-reveal]',
  y = 34,
  duration = 0.95,
  stagger = 0.14,
  scale,
  start = 'top 82%',
  once = true,
  enabled = true,
} = {}) {
  const containerRef = useRef(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!enabled) return
    const container = containerRef.current
    if (!container) return
    if (reduced) return // Leave content in its natural, visible state.

    let ctx
    let cancelled = false

    loadGsap().then((lib) => {
      if (!lib || cancelled || !containerRef.current) return
      const { gsap } = lib

      // `self.selector` scopes the query to this container — without it every
      // section's [data-reveal] elements would be driven by the first trigger.
      ctx = gsap.context((self) => {
        const targets = self.selector(selector)
        if (!targets.length) return

        const from = { opacity: 0, y, filter: 'blur(6px)' }
        if (scale != null) from.scale = scale

        gsap.set(targets, from)

        gsap.to(targets, {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration,
          stagger,
          ease: 'power2.out',
          clearProps: 'filter',
          scrollTrigger: {
            trigger: containerRef.current,
            start,
            toggleActions: once
              ? 'play none none none'
              : 'play reverse play reverse',
          },
        })
      }, containerRef)
    })

    return () => {
      cancelled = true
      ctx?.revert()
    }
  }, [selector, y, duration, stagger, scale, start, once, reduced, enabled])

  return containerRef
}

export default useScrollReveal
