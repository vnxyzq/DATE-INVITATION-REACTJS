export function generateBars(count = 44): number[] {
  return Array.from({ length: count }, () => {
    const wide = Math.random() > 0.62
    return wide ? 2 + Math.floor(Math.random() * 3) : 1
  })
}
