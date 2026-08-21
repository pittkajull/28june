import { useEffect, useState } from 'react'
import { getState, subscribe, toggle, play, pause } from '../lib/audio'

/**
 * Subscribes to the shared music source.
 * Returns `{ available, playing, toggle, play, pause }` — `available` is null
 * until the track has been checked for, then true/false.
 */
export function useBackgroundMusic() {
  const [snapshot, setSnapshot] = useState(getState)

  useEffect(() => subscribe(setSnapshot), [])

  return { ...snapshot, toggle, play, pause }
}

export default useBackgroundMusic
