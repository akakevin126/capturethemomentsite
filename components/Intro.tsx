import Reveal from './Reveal'

const marqueeItems = [
  'Weddings',
  'Portraits',
  'Family',
  'Film',
  'Editorial',
  'Engagements',
  'Events',
  'Commercial',
]

export default function Intro() {
  return (
    <section className="section section-cream py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow mb-8 text-fg-ink/55">A note from Sammy</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="display max-w-[1100px] text-[clamp(2rem,5.2vw,4.75rem)] text-fg-ink">
            Photographs that feel like the day itself —
            <span className="text-fg-ink/55"> warm, honest, alive.</span> The kind you'll
            still love in twenty years.
          </p>
        </Reveal>
      </div>

      {/* Word marquee */}
      <div className="relative mt-20 overflow-hidden border-y border-[var(--line-ink)] py-6">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((w, i) => (
            <span
              key={i}
              className="display text-[clamp(2rem,4vw,3.25rem)] text-fg-ink/30"
            >
              {w}
              <span className="px-6 text-accent">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
