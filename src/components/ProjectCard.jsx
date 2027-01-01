import LayerGlyph from './LayerGlyph.jsx'

export default function ProjectCard({ p }) {
  return (
    <article className="card flex flex-col gap-6 p-6 sm:flex-row sm:gap-7 sm:p-7">
      <div className="flex shrink-0 items-center justify-center rounded-2xl bg-accent-soft px-6 py-5 sm:w-[130px] sm:px-0">
        <LayerGlyph layerIds={p.layerIds} labels />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <p className="text-sm text-muted">{p.meta}</p>
        <h3 className="font-display text-[26px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[30px]">{p.title}</h3>
        {p.href && (
          <a href={p.href} className="w-fit text-[15px] font-semibold text-accent" target="_blank" rel="noreferrer">
            {p.linkLabel} <span aria-hidden="true">↗</span>
          </a>
        )}
        {p.image && (
          <img src={p.image.src} srcSet={p.image.srcSet} sizes="(min-width: 1024px) 500px, 90vw" width={p.image.width} height={p.image.height} alt={p.image.alt} loading="lazy" decoding="async" className="mt-1 h-auto w-full rounded-xl border border-line" />
        )}
        <p className="text-base text-ink-soft">{p.text}</p>
        <p className="mt-auto pt-2 font-display text-[28px] font-extrabold text-accent">
          {p.stat} <span className="font-sans text-sm font-medium text-muted">{p.statLabel}</span>
        </p>
      </div>
    </article>
  )
}
