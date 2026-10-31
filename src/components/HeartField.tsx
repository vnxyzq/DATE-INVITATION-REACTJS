import { useMemo } from 'react'

interface HeartFieldProps {
  count?: number
}

interface HeartSpec {
  id: number
  left: number
  size: number
  delay: number
  duration: number
  opacity: number
}

export function HeartField({ count = 14 }: HeartFieldProps) {
  const hearts = useMemo<HeartSpec[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 12 + Math.random() * 20,
        delay: Math.random() * 9,
        duration: 9 + Math.random() * 9,
        opacity: 0.14 + Math.random() * 0.32,
      })),
    [count],
  )

  return (
    <div className="heart-field" aria-hidden="true">
      {hearts.map(h => (
        <span
          key={h.id}
          className="heart"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            opacity: h.opacity,
          }}
        >
          💗
        </span>
      ))}
    </div>
  )
}
