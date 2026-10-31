import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from './Button'
import { config } from '../config'

interface StepVenueProps {
  selected: string | null
  date: string
  time: string
  onSelect: (name: string) => void
  onConfirm: () => void
}

function formatShort(date: string, time: string): string {
  const d = new Date(`${date}T${time}`)
  if (Number.isNaN(d.getTime())) return ''
  const day = d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })
  const t = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
  return `${day}, ${t}`
}

function VenueLogo({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <span className="venue-logo-fallback" aria-hidden="true">
        {name.charAt(0)}
      </span>
    )
  }

  return (
    <img
      className="venue-logo"
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export function StepVenue({ selected, date, time, onSelect, onConfirm }: StepVenueProps) {
  return (
    <section className="step" aria-label="Choose where to eat">
      <motion.h1
        className="headline"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      >
        {config.venue.headline}
      </motion.h1>
      <div className="venue-grid" role="radiogroup" aria-label="Venue choices">
        {config.venues.map((v, i) => (
          <motion.button
            key={v.name}
            type="button"
            role="radio"
            aria-checked={selected === v.name}
            className={selected === v.name ? 'venue-card selected' : 'venue-card'}
            onClick={() => onSelect(v.name)}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, type: 'spring', stiffness: 240, damping: 24 }}
            whileTap={{ scale: 0.97 }}
          >
            <VenueLogo src={v.logo} name={v.name} />
            <span className="venue-name">{v.name}</span>
            <span className="venue-caption">{v.caption}</span>
          </motion.button>
        ))}
      </div>
      {selected && (
        <motion.p
          className="preview-ticket"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        >
          {config.venue.previewLead} {selected}, {formatShort(date, time)}, you + me
        </motion.p>
      )}
      <Button onClick={onConfirm} disabled={!selected} className="full-width">
        {config.venue.confirmLabel}
      </Button>
    </section>
  )
}