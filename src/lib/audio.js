/**
 * One shared music source for the whole page.
 *
 * Both the floating toggle and the vinyl player talk to this module instead of
 * owning their own <audio>, so the song can never play over itself and the two
 * controls always agree about what's happening.
 *
 * Music never starts on its own — `play()` only ever runs from a real tap.
 */

export const TRACK_URL = '/music/theme.mp3'
const TARGET_VOLUME = 0.4

let element = null
let fadeTimer = null
let availability = null

const listeners = new Set()

/** `available: null` means "we haven't looked yet". */
let state = { available: null, playing: false }

function emit() {
  const snapshot = { ...state }
  listeners.forEach((listener) => listener(snapshot))
}

function setState(patch) {
  state = { ...state, ...patch }
  emit()
}

function ensureElement() {
  if (element) return element
  element = new Audio(TRACK_URL)
  element.loop = true
  element.preload = 'none'
  element.volume = 0
  element.addEventListener('error', () =>
    setState({ available: false, playing: false }),
  )
  return element
}

/** HEAD-check the track once, so the UI can hide itself if there's no file. */
export function checkAvailability() {
  if (availability) return availability
  availability = fetch(TRACK_URL, { method: 'HEAD' })
    .then((res) => {
      setState({ available: res.ok })
      return res.ok
    })
    .catch(() => {
      setState({ available: false })
      return false
    })
  return availability
}

/** Ease the volume so the music never slams in or cuts out abruptly. */
function fadeTo(target, onDone) {
  const el = element
  if (!el) return
  window.clearInterval(fadeTimer)
  fadeTimer = window.setInterval(() => {
    const delta = target - el.volume
    if (Math.abs(delta) < 0.02) {
      el.volume = Math.min(1, Math.max(0, target))
      window.clearInterval(fadeTimer)
      onDone?.()
      return
    }
    el.volume = Math.min(1, Math.max(0, el.volume + delta * 0.16))
  }, 45)
}

export async function play() {
  const el = ensureElement()
  try {
    el.volume = 0
    await el.play()
    setState({ playing: true, available: true })
    fadeTo(TARGET_VOLUME)
    return true
  } catch {
    // Blocked by autoplay policy, or the file can't be decoded.
    setState({ playing: false })
    return false
  }
}

export function pause() {
  if (!element) return
  fadeTo(0, () => element?.pause())
  setState({ playing: false })
}

export function toggle() {
  if (state.playing) {
    pause()
    return Promise.resolve(false)
  }
  return play()
}

export function getState() {
  return { ...state }
}

export function subscribe(listener) {
  listeners.add(listener)
  listener({ ...state })
  checkAvailability()
  return () => listeners.delete(listener)
}
