import { motion } from 'framer-motion'
import type { PointerEvent } from 'react'
import { useRunawayButton } from '../hooks/useRunawayButton'
import { MAX_DODGES } from '../constants'
import { config } from '../config'

interface RunawayNoProps {
  onSurrenderYes: () => void
}

export function RunawayNo({ onSurrenderYes }: RunawayNoProps) {
  const { attempts, dodge, surrender, dodgeNow, areaRef } = useRunawayButton()

  const handlePointerEnter = (e: PointerEvent<HTMLButtonElement>) => {
    if (!surrender && e.pointerType === 'mouse') dodgeNow()
  }

  const handleClick = () => {
    if (surrender) onSurrenderYes()
    else dodgeNow()
  }

  return (
    <div ref={areaRef} className="runaway-area">
      <motion.button
        type="button"
        className={surrender ? 'btn btn-primary runaway surrendered' : 'btn btn-ghost runaway'}
        onPointerEnter={handlePointerEnter}
        onClick={handleClick}
        animate={
          surrender
            ? { x: 0, y: 0, scale: 1, rotate: 0 }
            : dodge
              ? { x: dodge.x, y: dodge.y, scale: dodge.scale, rotate: dodge.rotation }
              : { x: 0, y: 0, scale: 1, rotate: 0 }
        }
        transition={{ type: 'spring', stiffness: 520, damping: 26 }}
      >
        {surrender ? config.question.surrenderLabel : config.question.noLabel}
        {!surrender && attempts > 0 && (
          <span className="runaway-count" aria-hidden="true">
            {MAX_DODGES - attempts}
          </span>
        )}
      </motion.button>
    </div>
  )
}
