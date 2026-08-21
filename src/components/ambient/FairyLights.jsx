/**
 * A strand of fairy lights that drapes across the top of a section.
 * Pure SVG + CSS, no JS per frame.
 */
export function FairyLights({ className = '', bulbs = 11 }) {
  const width = 1000
  const sag = 54
  const path = `M0 12 Q ${width / 2} ${12 + sag * 2}, ${width} 12`

  const points = Array.from({ length: bulbs }, (_, i) => {
    const t = (i + 0.5) / bulbs
    const x = 2 * (1 - t) * t * (width / 2) + t * t * width
    const y =
      (1 - t) * (1 - t) * 12 + 2 * (1 - t) * t * (12 + sag * 2) + t * t * 12
    return { x, y, i }
  })

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 z-0 ${className}`}
    >
      <svg
        viewBox={`0 0 ${width} 150`}
        preserveAspectRatio="none"
        className="h-24 w-full sm:h-32"
      >
        <path
          d={path}
          fill="none"
          stroke="#d4a84b"
          strokeOpacity="0.3"
          strokeWidth="1.6"
        />
        {points.map(({ x, y, i }) => (
          <g key={i}>
            <line
              x1={x}
              y1={y}
              x2={x}
              y2={y + 9}
              stroke="#d4a84b"
              strokeOpacity="0.3"
              strokeWidth="1.3"
            />
            <circle
              cx={x}
              cy={y + 15}
              r="11"
              fill="#d4a84b"
              opacity="0.2"
              style={{
                animation: `lantern-glow ${3 + (i % 5) * 0.7}s ease-in-out ${
                  i * 0.24
                }s infinite`,
              }}
            />
            <circle
              cx={x}
              cy={y + 15}
              r="4.2"
              fill="#e8c878"
              stroke="#d4a84b"
              strokeOpacity="0.6"
              strokeWidth="0.8"
              style={{
                animation: `lantern-glow ${2.6 + (i % 4) * 0.6}s ease-in-out ${
                  i * 0.19
                }s infinite`,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  )
}

export default FairyLights
