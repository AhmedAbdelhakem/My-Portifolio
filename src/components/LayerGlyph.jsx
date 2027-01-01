import { layers } from '../content/site.js'

// A small stack of plates; the ones in layerIds are blue. Labels are optional (cards show them, story does not).
export default function LayerGlyph({ layerIds, labels = false }) {
  const built = layers.filter((l) => layerIds.includes(l.id)).map((l) => l.name)
  return (
    <div role="img" aria-label={`Layers: ${built.join(', ')}`} className={`glyph ${labels ? 'glyph-labels' : ''}`}>
      {layers.map((l) => (
        <span key={l.id} className={`glyph-plate ${layerIds.includes(l.id) ? 'is-on' : ''}`}>
          {labels && <span className="glyph-text">{l.name}</span>}
        </span>
      ))}
    </div>
  )
}
