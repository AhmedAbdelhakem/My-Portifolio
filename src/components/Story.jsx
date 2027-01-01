import LayerGlyph from './LayerGlyph.jsx'
import { story } from '../content/site.js'

export default function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="border-b border-line">
      <div className="mx-auto flex max-w-[1312px] flex-col gap-14 px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 id="story-title" className="section-title">How my stack grew</h2>
          <p className="max-w-[420px] text-muted">I didn’t start full-stack. I added one layer at a time, each time a real product needed it.</p>
        </div>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(340px,100%),1fr))] gap-6">
          {story.map((s) => (
            <li key={s.year} className="card flex flex-col gap-5 p-7">
              <div className="flex items-start justify-between">
                <span className="font-display text-[56px] font-extrabold leading-none tracking-[-0.03em]">{s.year}</span>
                <LayerGlyph layerIds={s.layerIds} />
              </div>
              <h3 className="font-display text-[22px] font-bold leading-tight">{s.title}</h3>
              <p className="text-base text-ink-soft">{s.text}</p>
              <p className="mt-auto text-sm font-semibold text-accent">{s.added}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
