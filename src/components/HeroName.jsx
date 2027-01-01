import { useEffect, useRef } from 'react'
import { person } from '../content/site.js'
import { finePointer, useMotionAllowed } from '../lib/useMotionAllowed.js'

// Rest and peak values of the variable font axes; the letter nearest the pointer moves to the peak.
const REST = { w: 780, d: 92 }
const PEAK = { w: 220, d: 122 }
const RADIUS = 0.22

function Line({ word, lineRef, blue }) {
  return (
    <span ref={lineRef} aria-hidden="true" className={`block whitespace-nowrap ${blue ? 'hero-line-blue' : ''}`}>
      {word.split('').map((c, i) => (
        <span key={i} className="hero-letter">{c}</span>
      ))}
    </span>
  )
}

export default function HeroName() {
  const motion = useMotionAllowed()
  const box = useRef(null)
  const lines = [useRef(null), useRef(null)]

  useEffect(() => {
    const el = box.current
    if (!motion || !finePointer() || !el) return
    let frame = 0
    let pointer = null

    const paint = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      lines.forEach((line, row) => {
        const letters = line.current?.children ?? []
        const n = letters.length
        for (let i = 0; i < n; i++) {
          let t = 0
          if (pointer) {
            const x = (i + 0.5) / n
            const mx = (pointer.x - r.left) / r.width
            const my = (pointer.y - r.top) / r.height
            const dy = row === 0 ? Math.max(0, my - 0.45) : Math.max(0, 0.55 - my)
            t = Math.max(0, 1 - (Math.abs(mx - x) + dy) / RADIUS)
          }
          const s = letters[i].style
          s.fontVariationSettings = `'wght' ${Math.round(REST.w + (PEAK.w - REST.w) * t)}, 'wdth' ${Math.round(REST.d + (PEAK.d - REST.d) * t)}`
          s.color = row === 1 && t > 0.35 ? 'var(--color-accent)' : ''
        }
      })
    }
    const schedule = (p) => {
      pointer = p
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onMove = (e) => schedule({ x: e.clientX, y: e.clientY })
    const onLeave = () => schedule(null)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
    }
    // lines holds stable refs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motion])

  return (
    <h1 ref={box} className="hero-name font-display" aria-label={person.name}>
      <Line word={person.first} lineRef={lines[0]} />
      <Line word={person.last} lineRef={lines[1]} blue />
    </h1>
  )
}
