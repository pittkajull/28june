/**
 * GSAP is loaded lazily and defensively.
 *
 * Everything on this site is readable without animation. We only ever hide an
 * element *after* GSAP has confirmed it loaded, so a failed CDN, a blocked
 * bundle, or an old browser degrades to plain visible content instead of a
 * blank page.
 */

let loader = null

export function loadGsap() {
  if (loader) return loader

  loader = (async () => {
    try {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      gsap.registerPlugin(ScrollTrigger)
      return { gsap, ScrollTrigger }
    } catch (error) {
      // Swallow: callers treat null as "animate nothing, show everything".
      console.warn('[amalia] GSAP unavailable — falling back to static layout.')
      return null
    }
  })()

  return loader
}

/**
 * Refresh ScrollTrigger after layout-shifting things like image loads.
 * Debounced, because a gallery of lazy images would otherwise fire one full
 * recalculation per photo as they trickle in.
 */
let refreshTimer = null
export function refreshScrollTriggers() {
  window.clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(async () => {
    const lib = await loadGsap()
    lib?.ScrollTrigger.refresh()
  }, 180)
}
