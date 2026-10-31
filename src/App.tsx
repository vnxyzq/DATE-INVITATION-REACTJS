import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { StepDoor } from './components/StepDoor'
import { StepQuestion } from './components/StepQuestion'
import { StepDateTime } from './components/StepDateTime'
import { StepVenue } from './components/StepVenue'
import { Receipt } from './components/Receipt'
import { HeartField } from './components/HeartField'
import { useLocalDraft } from './hooks/useLocalDraft'
import type { Step } from './types/invitation'

export default function App() {
  const { draft, update } = useLocalDraft()
  const [step, setStep] = useState<Step>(0)
  const [soundOn, setSoundOn] = useState(false)

  useEffect(() => {
    let buffer = ''
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const handler = (e: KeyboardEvent) => {
      if (e.key && e.key.length === 1) {
        buffer = (buffer + e.key.toLowerCase()).slice(-3)
        if (buffer === 'yes' && !reduced) {
          const heart = confetti.shapeFromText({ text: '💗' })
          confetti({ shapes: [heart], scalar: 2, particleCount: 42, spread: 110, origin: { y: 0.75 } })
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const go = (s: Step) => setStep(s)

  return (
    <div className="app">
      <div className="bg" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>
      <div className="grain" aria-hidden="true" />
      <HeartField />

      {step > 0 && (
        <nav className="progress" aria-label="Progress">
          {([0, 1, 2, 3, 4] as Step[]).map(i => (
            <span
              key={i}
              className={i <= step ? 'progress-heart filled' : 'progress-heart'}
              aria-hidden="true"
            >
              ♥
            </span>
          ))}
        </nav>
      )}

      <AnimatePresence mode="wait">
        <motion.main
          key={step}
          className="stage"
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -48 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {step === 0 && <StepDoor onNext={() => go(1)} />}
          {step === 1 && (
            <StepQuestion
              soundOn={soundOn}
              onYes={() => {
                update({ answer: 'yes' })
                go(2)
              }}
            />
          )}
          {step === 2 && (
            <StepDateTime
              date={draft.date}
              time={draft.time}
              onDate={v => update({ date: v })}
              onTime={v => update({ time: v })}
              onNext={() => go(3)}
            />
          )}
          {step === 3 && (
            <StepVenue
              selected={draft.venue}
              date={draft.date}
              time={draft.time}
              onSelect={v => update({ venue: v })}
              onConfirm={() => go(4)}
            />
          )}
          {step === 4 && <Receipt draft={draft} />}
        </motion.main>
      </AnimatePresence>

      <button
        type="button"
        className="sound-toggle"
        onClick={() => setSoundOn(v => !v)}
        aria-label={soundOn ? 'Mute sounds' : 'Turn sounds on'}
        aria-pressed={soundOn}
      >
        {soundOn ? '🔔' : '🔕'}
      </button>
    </div>
  )
}
