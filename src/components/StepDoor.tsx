import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from './Button'
import { config } from '../config'

interface StepDoorProps {
  onNext: () => void
}

export function StepDoor({ onNext }: StepDoorProps) {
  const full = config.door.line
  const [text, setText] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(full)
      setDone(true)
      return
    }
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setText(full.slice(0, i))
      if (i >= full.length) {
        window.clearInterval(id)
        setDone(true)
      }
    }, 42)
    return () => window.clearInterval(id)
  }, [full])

  return (
    <section className="step door-step" aria-label="Introduction">
      <motion.p
        className="door-kicker"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {config.door.kicker}
      </motion.p>
      <h1 className="door-line" aria-label={full}>
        {text}
        {!done && (
          <span className="caret" aria-hidden="true">
            |
          </span>
        )}
      </h1>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      >
        <Button onClick={onNext} disabled={!done} className="door-cta">
          {config.door.cta}
        </Button>
      </motion.div>
    </section>
  )
}
