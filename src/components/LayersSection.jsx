import { useState } from 'react'
import LayerStack from './LayerStack.jsx'
import { layers } from '../content/site.js'

export default function LayersSection() {
  const [selectedId, setSelectedId] = useState('api')

  return (
    <section id="layers" aria-labelledby="layers-title" className="overflow-hidden border-b border-line">
      <div className="mx-auto flex max-w-[1312px] flex-wrap items-center gap-x-16 gap-y-12 px-5 py-20 sm:px-8 sm:py-26">
        <div className="min-w-0 flex-[1_1_480px]">
          <LayerStack layers={layers} selectedId={selectedId} />
        </div>
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-7">
          <h2 id="layers-title" className="section-title">One developer.<br />Every layer.</h2>
          <p className="max-w-[480px] text-ink-soft">
            Most teams split a product between a mobile developer, a frontend developer and a backend developer. On my last four products, that was one person. Pick a layer to see what I use there.
          </p>
          <ul className="border-t border-line">
            {layers.map((l) => {
              const on = l.id === selectedId
              return (
                <li key={l.id} className="border-b border-line">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSelectedId(l.id)}
                    onMouseEnter={() => setSelectedId(l.id)}
                    onFocus={() => setSelectedId(l.id)}
                    className={`layer-row ${on ? 'is-on' : ''}`}
                  >
                    <span className="layer-name">{l.name}</span>
                    <span className="layer-tools">{l.tools}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
