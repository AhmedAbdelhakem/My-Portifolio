import { numbers } from '../content/site.js'

export default function Numbers() {
  return (
    <section aria-label="Numbers" className="bg-ink text-paper">
      <dl className="mx-auto grid max-w-[1312px] grid-cols-2 gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-4 lg:gap-10">
        {numbers.map((n, i) => (
          <div key={n.label} className="flex flex-col-reverse gap-2">
            <dt className="text-[15px] text-[#B9B6AC] sm:text-base">{n.label}</dt>
            <dd className={`font-display text-[44px] font-extrabold leading-none tracking-[-0.03em] sm:text-[64px] ${i === 2 ? 'text-[#8FA0FF]' : ''}`}>{n.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
