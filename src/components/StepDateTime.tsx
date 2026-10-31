import { motion } from 'framer-motion'
import { Button } from './Button'
import { config } from '../config'

interface StepDateTimeProps {
  date: string
  time: string
  onDate: (value: string) => void
  onTime: (value: string) => void
  onNext: () => void
}

function todayISO(): string {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

function summarize(date: string, time: string): string {
  if (!date || !time) return ''
  const d = new Date(`${date}T${time}`)
  if (Number.isNaN(d.getTime())) return ''
  const day = d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })
  const t = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
  return `${day} at ${t} — I like it.`
}

export function StepDateTime({ date, time, onDate, onTime, onNext }: StepDateTimeProps) {
  const ready = Boolean(date && time)
  const summary = summarize(date, time)

  return (
    <section className="step" aria-label="Pick a date and time">
      <motion.h1
        className="headline"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      >
        {config.dateTime.headline}
      </motion.h1>
      <motion.div
        className="warm-card"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 22 }}
      >
        <div className="field">
          <label htmlFor="date-input">{config.dateTime.dateLabel}</label>
          <input
            id="date-input"
            type="date"
            min={todayISO()}
            value={date}
            onChange={e => onDate(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="time-input">{config.dateTime.timeLabel}</label>
          <input id="time-input" type="time" value={time} onChange={e => onTime(e.target.value)} />
        </div>
        {ready ? (
          <p className="live-summary" role="status">
            {summary}
          </p>
        ) : (
          <p className="nudge">{config.dateTime.nudge}</p>
        )}
        <Button onClick={onNext} disabled={!ready} className="full-width">
          {config.dateTime.continueLabel}
        </Button>
      </motion.div>
    </section>
  )
}
