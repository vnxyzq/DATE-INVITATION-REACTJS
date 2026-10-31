let ctx: AudioContext | null = null

export function playChime(): void {
  try {
    const ac = ctx ?? new AudioContext()
    ctx = ac
    const notes = [523.25, 659.25, 783.99]
    notes.forEach((freq, i) => {
      const osc = ac.createOscillator()
      const gain = ac.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      const t = ac.currentTime + i * 0.12
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.15, t + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.9)
      osc.connect(gain)
      gain.connect(ac.destination)
      osc.start(t)
      osc.stop(t + 1)
    })
  } catch {
    return
  }
}