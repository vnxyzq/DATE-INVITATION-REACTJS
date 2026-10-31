import { useCallback, useRef, useState } from 'react'
import { MAX_DODGES } from '../constants'

export interface Dodge {
  x: number
  y: number
  scale: number
  rotation: number
}

export function useRunawayButton() {
  const [attempts, setAttempts] = useState(0)
  const [dodge, setDodge] = useState<Dodge | null>(null)
  const areaRef = useRef<HTMLDivElement | null>(null)

  const dodgeNow = useCallback(() => {
    if (attempts >= MAX_DODGES) return
    const next = attempts + 1
    setAttempts(next)
    if (next >= MAX_DODGES) {
      setDodge(null)
      return
    }
    const area = areaRef.current?.getBoundingClientRect()
    const rangeX = Math.min((area?.width ?? 300) * 0.9, 300)
    const rangeY = Math.min((area?.height ?? 190) * 0.9, 200)
    const speed = Math.min(1 + next * 0.3, 1.8)
    setDodge({
      x: (Math.random() - 0.5) * rangeX * speed,
      y: (Math.random() - 0.5) * rangeY * speed,
      scale: Math.max(0.55, 1 - next * 0.09),
      rotation: (Math.random() - 0.5) * 20,
    })
  }, [attempts])

  return { attempts, dodge, surrender: attempts >= MAX_DODGES, dodgeNow, areaRef }
}
