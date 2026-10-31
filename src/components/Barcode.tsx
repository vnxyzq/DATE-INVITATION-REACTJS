import { useMemo } from 'react'
import { generateBars } from '../lib/barcode'

export function Barcode() {
  const bars = useMemo(() => generateBars(), [])
  const number = useMemo(() => {
    const n = String(1 + Math.floor(Math.random() * 9999)).padStart(4, '0')
    return `NO. ${n}-${new Date().getFullYear()}`
  }, [])

  return (
    <div className="barcode" aria-hidden="true">
      <div className="barcode-bars">
        {bars.map((width, i) => (
          <span key={i} style={{ width }} />
        ))}
      </div>
      <p className="barcode-number">{number}</p>
    </div>
  )
}
