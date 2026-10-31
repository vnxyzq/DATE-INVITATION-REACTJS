import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Button } from './Button'
import { RunawayNo } from './RunawayNo'
import { playChime } from '../lib/chime'
import { config } from '../config'

interface StepQuestionProps {
  soundOn: boolean
  onYes: () => void
}

function burst(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  confetti({
    particleCount: 150,
    spread: 78,
    origin: { y: 0.6 },
    colors: ['#d84343', '#f2a7a7', '#e8b4b8', '#f7d794', '#fdf8f3'],
  })
}

export function StepQuestion({ soundOn, onYes }: StepQuestionProps) {
  const handleYes = () => {
    burst()
    if (soundOn) playChime()
    onYes()
  }

  return (
    <section className="step" aria-label="The question">
      <motion.h1
        className="headline"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      >
        {config.question.headline}
      </motion.h1>
      <motion.div
        className="question-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, type: 'spring', stiffness: 200, damping: 22 }}
      >
        <Button onClick={handleYes} className="btn-yes">
          {config.question.yesLabel}
        </Button>
        <RunawayNo onSurrenderYes={handleYes} />
      </motion.div>
    </section>
  )
}
