import { useEffect, useRef } from 'react'
import { finePointer, useMotionAllowed } from '../lib/useMotionAllowed.js'

// Phase-2 seam: a three.js stack can replace this component with the same props.
// Decorative: the layer list next to it carries the same information for assistive technology.
export default function LayerStack({ layers, selectedId }) {
  const motion = useMotionAllowed()
  const box = useRef(null)

  useEffect(() => {
    const el = box.current
    if (!motion || !finePointer() || !el) return
    let frame = 0
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => el.style.setProperty('--tilt', `${Math.round(-45 + x * 30)}deg`))
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [motion])

  const last = layers.length - 1
  return (
    <div ref={box} className="stack-box" aria-hidden="true">
      <div className="stack">
        {layers.map((l, k) => (
          <div
            key={l.id}
            className={`plate ${l.id === selectedId ? 'is-on' : ''}`}
            style={{ '--z': last - k, '--lift': l.id === selectedId ? 1 : 0 }}
          >
            {l.name}
          </div>
        ))}
        <div className="stack-line" />
      </div>
      <span className="stack-caption">Ahmed runs through every layer</span>
    </div>
  )
}
