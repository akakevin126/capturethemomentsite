import Image from 'next/image'
import Reveal from './Reveal'

const pillars = [
  {
    img: '/img/portrait-woman.jpg',
    eyebrow: 'Pillar 01',
    title: 'Photography',
    body:
      'Weddings, engagements, portraits, family, editorial. Considered light, honest expression, and a steady hand from prep to last dance.',
    chips: ['Weddings', 'Portraits', 'Family', 'Editorial'],
  },
  {
    img: '/img/sammy-filming.jpg',
    eyebrow: 'Pillar 02',
    title: 'Videography',
    body:
      'Cinematic films for weddings, brands, and events. Documentary at heart — edited like a short film, not a highlight reel.',
    chips: ['Weddings', 'Events', 'Brand & Commercial', 'Music'],
  },
]

export default function Services() {
  return (
    <section id="services" className="section section-cream py-28 md:py-44">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow text-fg-ink/55">Services</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="display mt-4 max-w-[1100px] text-[clamp(2.5rem,6.5vw,5.5rem)] text-fg-ink">
            Two crafts, one storyteller.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-2 md:gap-8">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <article className="group relative flex h-full flex-col overflow-hidden bg-fg-ink/[0.03] transition-transform duration-700 hover:-translate-y-1">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={p.img}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                    quality={82}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-10">
                  <p className="eyebrow text-fg-ink/45">{p.eyebrow}</p>
                  <h3 className="display mt-4 text-[clamp(2rem,4vw,3.25rem)] text-fg-ink">
                    <span className="accent-underline">{p.title}</span>
                  </h3>
                  <p className="mt-5 max-w-[480px] text-base leading-relaxed text-fg-ink/70">
                    {p.body}
                  </p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {p.chips.map((c) => (
                      <li
                        key={c}
                        className="rounded-full border border-fg-ink/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-fg-ink/70"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#inquiry"
                    className="accent-underline mt-10 inline-block w-fit text-[12px] uppercase tracking-[0.22em] text-fg-ink"
                  >
                    Inquire →
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
