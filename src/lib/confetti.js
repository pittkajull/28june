/**
 * Confetti, lazily imported so it never blocks first paint and never breaks the
 * page if the module fails to resolve.
 */

const PALETTE = ['#eeb3aa', '#eecb85', '#c4b7d9', '#f9eed6', '#e0b05c', '#f6d3cd']

let confettiPromise = null

function getConfetti() {
  if (!confettiPromise) {
    confettiPromise = import('canvas-confetti')
      .then((m) => m.default)
      .catch(() => null)
  }
  return confettiPromise
}

/**
 * A warm, two-sided burst — soft counts so mobile GPUs stay comfortable.
 * @param {{ reduced?: boolean }} options
 */
export async function celebrate({ reduced = false } = {}) {
  const confetti = await getConfetti()
  if (!confetti) return

  const base = {
    colors: PALETTE,
    disableForReducedMotion: reduced,
    scalar: 0.9,
    ticks: 260,
  }

  if (reduced) {
    confetti({ ...base, particleCount: 40, spread: 70, origin: { y: 0.6 } })
    return
  }

  confetti({ ...base, particleCount: 70, spread: 62, startVelocity: 42, origin: { x: 0.5, y: 0.62 } })

  // Two flanking puffs, slightly delayed, for a hand-thrown feel.
  window.setTimeout(() => {
    confetti({ ...base, particleCount: 34, angle: 62, spread: 58, origin: { x: 0.08, y: 0.72 } })
    confetti({ ...base, particleCount: 34, angle: 118, spread: 58, origin: { x: 0.92, y: 0.72 } })
  }, 160)

  // A slow drift of "petals" to settle the moment.
  window.setTimeout(() => {
    confetti({
      ...base,
      particleCount: 26,
      spread: 120,
      startVelocity: 22,
      gravity: 0.45,
      decay: 0.92,
      scalar: 1.15,
      origin: { x: 0.5, y: 0.24 },
    })
  }, 420)
}
