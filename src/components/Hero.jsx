import HeroName from './HeroName.jsx'
import { hero, person } from '../content/site.js'

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="border-b border-line">
      <div className="mx-auto flex max-w-[1312px] flex-col gap-10 px-5 pb-16 pt-16 sm:px-8 sm:pt-22">
        <HeroName />
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
          <p className="max-w-[660px] flex-[1_1_520px] text-[clamp(20px,1.9vw,27px)] leading-[1.4]">{hero.intro}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#layers" className="btn btn-dark">See how</a>
            <a href={person.cv} download className="btn btn-line">Download CV (PDF)</a>
            <a href={`mailto:${person.email}`} className="btn btn-line">Email me</a>
          </div>
        </div>
      </div>
    </section>
  )
}
