import React from 'react'

type SlotMachineProps = {
  items: string[]
  durationMs?: number
  onDone?: (value: string) => void
}

export default function SlotMachine({ items, durationMs = 2200, onDone }: SlotMachineProps) {
  const [spinning, setSpinning] = React.useState(false)
  const [index, setIndex] = React.useState(0)
  const rafRef = React.useRef<number | null>(null)

  const spin = React.useCallback(() => {
    if (spinning || items.length === 0) return
    setSpinning(true)

    const start = performance.now()
    const resultIndex = Math.floor(Math.random() * items.length)

    // Choose a number of steps so we loop several times then land on resultIndex
    const fullLoops = 6 + Math.floor(Math.random() * 3) // 6-8 loops
    const totalSteps = fullLoops * items.length + ((resultIndex - index + items.length) % items.length)

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs)
      const eased = easeOutCubic(t)
      const step = Math.floor(eased * totalSteps)
      const cur = (index + step) % items.length
      setIndex(cur)

      if (t < 1) {
        rafRef.current = requestAnimationFrame(frame)
      } else {
        setSpinning(false)
        onDone?.(items[resultIndex])
      }
    }

    rafRef.current = requestAnimationFrame(frame)
  }, [spinning, items, durationMs, index, onDone])

  React.useEffect(() => {
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Show three rows (prev, current, next) for a subtle reel effect
  const prev = items[(index - 1 + items.length) % items.length]
  const cur = items[index % items.length]
  const next = items[(index + 1) % items.length]

  return (
    <div>
      <div className="slot-window" aria-live="polite" aria-atomic>
        <div className="slot-row" style={{ opacity: 0.35 }}>{prev}</div>
        <div className="slot-row">{cur}</div>
        <div className="slot-row" style={{ opacity: 0.35 }}>{next}</div>
        <div className="divider"></div>
      </div>
      <div className="controls">
        <button className="button" onClick={spin} disabled={spinning} aria-label="Spin the wheel">
          {spinning ? 'Spinning…' : 'Pick a Restaurant'}
        </button>
      </div>
    </div>
  )
}

