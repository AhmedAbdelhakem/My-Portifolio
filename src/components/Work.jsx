import ProjectCard from './ProjectCard.jsx'
import { moreWork, products } from '../content/site.js'

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-b border-line">
      <div className="mx-auto flex max-w-[1312px] flex-col gap-14 px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 id="work-title" className="section-title">Four products I built</h2>
          <p className="max-w-[380px] text-muted">The blue plates show which layers of each product I built.</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(520px,100%),1fr))] gap-7">
          {products.map((p) => <ProjectCard key={p.title} p={p} />)}
        </div>
        <div>
          <h3 className="mb-2 font-display text-xl font-bold">More work</h3>
          <ul className="border-t border-line">
            {moreWork.map((w) => {
              const inner = (
                <>
                  <span className="font-display text-xl font-semibold sm:text-2xl">{w.name}{w.href && <span aria-hidden="true"> ↗</span>}</span>
                  <span className="text-[15px] text-muted">{w.stack}</span>
                </>
              )
              const cls = 'flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5'
              return (
                <li key={w.name} className="border-b border-line">
                  {w.href ? <a href={w.href} className={`${cls} no-underline hover:text-accent`} target="_blank" rel="noreferrer">{inner}</a> : <div className={cls}>{inner}</div>}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
