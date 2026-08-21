import { useMemo } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function seeded(index, salt = 1) {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453
  return x - Math.floor(x)
}

/**
 * Slow-rising dust and petals behind the whole page.
 * Pink/rose petals on dark background.
 */
export function FloatingPetals({ count = 26 }) {
  const reduced = usePrefersReducedMotion()

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const isPetal = seeded(i, 5) > 0.62
        const size = isPetal ? 7 + seeded(i, 2) * 9 : 2.5 + seeded(i, 2) * 3.5
        return {
          id: i,
          isPetal,
          size,
          left: seeded(i, 1) * 100,
          riseDuration: 20 + seeded(i, 3) * 26,
          riseDelay: -seeded(i, 4) * 40,
          swayDuration: 5 + seeded(i, 6) * 6,
          opacity: 0.2 + seeded(i, 7) * 0.4,
          hue: ['#d46080', '#b84060', '#e8809c', '#6b1d35'][i % 4],
        }
      }),
    [count],
  )

  if (reduced) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-0 will-change-transform"
          style={{
            left: `${p.left}%`,
            animation: `petal-rise ${p.riseDuration}s linear ${p.riseDelay}s infinite`,
          }}
        >
          <span
            className="block will-change-transform"
            style={{
              animation: `petal-sway ${p.swayDuration}s ease-in-out infinite alternate`,
            }}
          >
            <span
              className="block"
              style={{
                width: `${p.size}px`,
                height: `${p.isPetal ? p.size * 0.72 : p.size}px`,
                opacity: p.opacity,
                background: p.hue,
                borderRadius: p.isPetal ? '60% 40% 55% 45% / 55% 60% 40% 45%' : '9999px',
                boxShadow: p.isPetal ? 'none' : `0 0 ${p.size * 2.4}px ${p.hue}`,
              }}
            />
          </span>
        </span>
      ))}
    </div>
  )
}

export default FloatingPetals
