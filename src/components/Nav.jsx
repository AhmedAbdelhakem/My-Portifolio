import { person } from '../content/site.js'

const links = [
  ['#layers', 'Layers'],
  ['#story', 'Story'],
  ['#work', 'Work'],
  ['#contact', 'Contact'],
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-[1312px] flex-wrap items-center justify-between gap-x-4 sm:gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
        <a href="#top" className="font-display text-[17px] font-bold no-underline">{person.name}</a>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] sm:text-base">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="hidden no-underline hover:text-accent sm:inline">{label}</a>
          ))}
          <a href={person.cv} download className="hidden font-semibold text-accent no-underline md:inline">Download CV (PDF)</a>
          <span className="inline-flex items-center gap-2 text-[15px] text-muted">
            <span aria-hidden="true" className="live-dot size-2 rounded-full bg-[#1F9D55]" />
            Open to new roles
          </span>
        </div>
      </nav>
    </header>
  )
}
