import { useCallback, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

/**
 * Vintage red rotary wall phone — large handset, prominent design.
 * Click → rings (kring kring kring) with shaking animation.
 * Uses Web Audio API to generate the ringing tone — no external files needed.
 */

/* ── Ringtone Generator (Web Audio API) ──────────────────────────────── */

function createRingtone(audioCtx) {
  const duration = 2.4
  const sampleRate = audioCtx.sampleRate
  const length = sampleRate * duration
  const buffer = audioCtx.createBuffer(1, length, sampleRate)
  const data = buffer.getChannelData(0)

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate
    const cycle = t % 2.4
    let volume = 0
    if (cycle < 0.4) volume = 1
    else if (cycle >= 0.6 && cycle < 1.0) volume = 1
    else volume = 0

    const freq1 = 440
    const freq2 = 480
    const freq3 = 880
    const signal =
      0.35 * Math.sin(2 * Math.PI * freq1 * t) +
      0.25 * Math.sin(2 * Math.PI * freq2 * t) +
      0.1 * Math.sin(2 * Math.PI * freq3 * t)

    const tremolo = 1 + 0.15 * Math.sin(2 * Math.PI * 12 * t)
    data[i] = volume * signal * tremolo * 0.3
  }

  return buffer
}

/* ── Phone SVG — Big Handset Style ───────────────────────────────────── */

function PhoneSVG() {
  return (
    <svg viewBox="10 0 200 300" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="body-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="handset-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id="dial-inner" cx="45%" cy="40%">
          <stop offset="0%" stopColor="#555" />
          <stop offset="100%" stopColor="#222" />
        </radialGradient>
        <radialGradient id="center-cap" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#e83050" />
          <stop offset="100%" stopColor="#a01030" />
        </radialGradient>
      </defs>

      {/* ── BODY ── */}
      <rect x="50" y="110" width="120" height="170" rx="12" fill="#c41e3a" />
      {/* Body top highlight */}
      <rect x="52" y="112" width="116" height="50" rx="10" fill="url(#body-shine)" opacity="0.35" />
      {/* Body bottom shadow */}
      <rect x="50" y="220" width="120" height="60" rx="12" fill="#8B0000" opacity="0.25" />

      {/* ── CRADLE (where handset sits) ── */}
      <rect x="58" y="118" width="104" height="14" rx="5" fill="#a01830" />
      {/* Hook switches */}
      <rect x="72" y="120" width="14" height="10" rx="3" fill="#2a2a2a" />
      <rect x="134" y="120" width="14" height="10" rx="3" fill="#2a2a2a" />

      {/* ── HANDSET (Genggaman) — BIG and prominent ── */}
      <g>
        {/* Shadow under handset */}
        <ellipse cx="110" cy="108" rx="70" ry="8" fill="#000" opacity="0.2" />

        {/* Left earpiece end — bulbous */}
        <ellipse cx="50" cy="92" rx="26" ry="20" fill="#222" />
        <ellipse cx="50" cy="92" rx="24" ry="18" fill="#2c2c2c" />
        {/* Earpiece holes */}
        <circle cx="50" cy="90" r="10" fill="#1a1a1a" />
        <circle cx="50" cy="90" r="7" fill="#111" />
        {/* Earpiece grid dots */}
        {[
          [-4, -4], [0, -4], [4, -4],
          [-4, 0], [0, 0], [4, 0],
          [-4, 4], [0, 4], [4, 4],
        ].map(([dx, dy], i) => (
          <circle key={`ear-${i}`} cx={50 + dx} cy={90 + dy} r="1" fill="#222" opacity="0.6" />
        ))}

        {/* Handle / grip (middle part) */}
        <rect x="70" y="84" width="80" height="16" rx="8" fill="#2a2a2a" />
        <rect x="72" y="85" width="76" height="6" rx="3" fill="url(#handset-shine)" opacity="0.3" />

        {/* Right mouthpiece end — bulbous */}
        <ellipse cx="170" cy="92" rx="26" ry="20" fill="#222" />
        <ellipse cx="170" cy="92" rx="24" ry="18" fill="#2c2c2c" />
        {/* Mouthpiece holes */}
        <circle cx="170" cy="90" r="10" fill="#1a1a1a" />
        <circle cx="170" cy="90" r="7" fill="#111" />
        {/* Mouthpiece grid dots */}
        {[
          [-4, -4], [0, -4], [4, -4],
          [-4, 0], [0, 0], [4, 0],
          [-4, 4], [0, 4], [4, 4],
        ].map(([dx, dy], i) => (
          <circle key={`mouth-${i}`} cx={170 + dx} cy={90 + dy} r="1" fill="#222" opacity="0.6" />
        ))}

        {/* Top highlight on handle */}
        <rect x="74" y="83" width="72" height="4" rx="2" fill="#444" opacity="0.25" />
      </g>

      {/* ── ROTARY DIAL ── */}
      <circle cx="110" cy="200" r="50" fill="#1a1a1a" />
      <circle cx="110" cy="200" r="48" fill="#222" />
      <circle cx="110" cy="200" r="46" fill="url(#dial-inner)" stroke="#3a3a3a" strokeWidth="0.8" />

      {/* Dial finger holes + numbers */}
      {[...Array(10)].map((_, i) => {
        const angle = ((i * 36 + 18) * Math.PI) / 180
        const holeR = 32
        const numR = 40
        const hx = 110 + holeR * Math.cos(angle)
        const hy = 200 + holeR * Math.sin(angle)
        const nx = 110 + numR * Math.cos(angle)
        const ny = 200 + numR * Math.sin(angle)
        return (
          <g key={`dial-${i}`}>
            <circle cx={hx} cy={hy} r="8" fill="#111" />
            <circle cx={hx} cy={hy} r="6.5" fill="#1a1a1a" />
            <text
              x={nx}
              y={ny}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#888"
              fontSize="7"
              fontFamily="Poppins, sans-serif"
              fontWeight="500"
            >
              {i}
            </text>
          </g>
        )
      })}

      {/* Center cap */}
      <circle cx="110" cy="200" r="15" fill="url(#center-cap)" />
      <circle cx="110" cy="200" r="13" fill="#d42040" />
      <circle cx="108" cy="198" r="5" fill="#fff" opacity="0.08" />

      {/* Finger stop tab */}
      <rect x="154" y="192" width="7" height="16" rx="3.5" fill="#444" />

      {/* ── COILED CORD ── */}
      {/* Curly cord from handset left side down to bottom of body */}
      <path
        d="M50 110 
           C45 125, 60 130, 55 145 
           C50 160, 65 165, 60 180 
           C55 195, 70 200, 65 215 
           C60 230, 75 235, 70 250 
           C65 265, 80 270, 75 285"
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M50 110 
           C45 125, 60 130, 55 145 
           C50 160, 65 165, 60 180 
           C55 195, 70 200, 65 215 
           C60 230, 75 235, 70 250 
           C65 265, 80 270, 75 285"
        fill="none"
        stroke="#333"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* ── Main Component ──────────────────────────────────────────────────── */

export function RotaryPhone() {
  const [ringing, setRinging] = useState(false)
  const reduced = usePrefersReducedMotion()
  const audioCtxRef = useRef(null)
  const sourceRef = useRef(null)
  const timerRef = useRef(null)

  const stopRing = useCallback(() => {
    if (sourceRef.current) {
      try { sourceRef.current.stop() } catch { /* */ }
      sourceRef.current = null
    }
    window.clearTimeout(timerRef.current)
    setRinging(false)
  }, [])

  const handleRing = useCallback(() => {
    if (ringing) {
      stopRing()
      return
    }

    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    const ctx = audioCtxRef.current
    if (ctx.state === 'suspended') ctx.resume()

    const buffer = createRingtone(ctx)
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.connect(ctx.destination)
    source.start()
    sourceRef.current = source

    setRinging(true)
    timerRef.current = window.setTimeout(stopRing, 8000)
  }, [ringing, stopRing])

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        type="button"
        onClick={handleRing}
        whileHover={reduced ? undefined : { scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.95 }}
        className="group relative cursor-pointer focus:outline-none"
        aria-label={ringing ? 'Stop the phone ringing' : 'Ring the phone'}
      >
        {/* Glow behind phone */}
        <div
          className={`absolute -inset-10 rounded-full transition-all duration-700 ${
            ringing
              ? 'bg-rose-500/25 blur-3xl scale-110'
              : 'bg-rose-500/8 blur-xl'
          }`}
        />

        {/* Phone with shake */}
        <motion.div
          className="relative h-52 w-44 sm:h-64 sm:w-52"
          animate={
            ringing && !reduced
              ? { rotate: [0, -3, 3, -2, 2, -1, 1, 0], x: [0, -2, 2, -1, 1, 0] }
              : { rotate: 0, x: 0 }
          }
          transition={
            ringing
              ? { duration: 0.4, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.3 }
          }
        >
          <PhoneSVG />
        </motion.div>

        {/* Ringing notes */}
        <AnimatePresence>
          {ringing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute -top-2 left-1/2 -translate-x-1/2"
            >
              <span className="flex gap-1 text-rose-400">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                    className="text-lg"
                  >
                    ♪
                  </motion.span>
                ))}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <motion.p
        className="font-hand text-sm text-ink-300/60"
        animate={ringing ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {ringing ? '' : 'tap to ring'}
      </motion.p>
    </div>
  )
}

export default RotaryPhone
