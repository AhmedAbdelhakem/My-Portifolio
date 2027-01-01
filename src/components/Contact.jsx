import { person, timeline } from '../content/site.js'

export default function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="bg-accent text-white">
      <div className="mx-auto flex max-w-[1312px] flex-col gap-9 px-5 pb-14 pt-24 sm:px-8 sm:pt-30">
        <h2 id="contact-title" className="font-display text-[clamp(52px,9vw,136px)] font-extrabold leading-[0.9] tracking-[-0.045em] [font-stretch:92%]">
          Need every layer?<br />Let’s talk.
        </h2>
        <a href={`mailto:${person.email}`} className="w-fit break-all font-display text-[clamp(16px,4.6vw,40px)] sm:text-[clamp(22px,2.8vw,40px)] font-semibold text-white underline-offset-8">{person.email}</a>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-[17px] font-semibold">
          <a href={person.cv} download className="text-white">Download CV (PDF)</a>
          <a href={person.linkedin} className="text-white" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={person.github} className="text-white" target="_blank" rel="noreferrer">GitHub</a>
          <a href={person.whatsapp} className="text-white" target="_blank" rel="noreferrer">WhatsApp {person.phone}</a>
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-2 border-t border-white/35 pt-7 text-[15px]">
          {timeline.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm opacity-85">
          <span>{person.name}</span>
          <span>Cairo, Egypt · open to remote work and relocation</span>
        </div>
      </div>
    </footer>
  )
}
