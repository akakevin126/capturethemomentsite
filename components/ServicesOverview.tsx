import Reveal from './Reveal'
import { Share2, Clapperboard, Megaphone, TrendingUp } from 'lucide-react'

const items = [
  {
    n: '01',
    title: 'Social Media Management',
    body: 'Monthly posting, captions, scheduling, and analytics.',
    Icon: Share2,
  },
  {
    n: '02',
    title: 'Content Creation',
    body: 'Photography, reels, promotional videos, and events.',
    Icon: Clapperboard,
  },
  {
    n: '03',
    title: 'Branding & Marketing',
    body: 'Campaigns, launches, and promotions.',
    Icon: Megaphone,
  },
  {
    n: '04',
    title: 'Growth Strategy',
    body: 'Audience targeting and profile optimization.',
    Icon: TrendingUp,
  },
]

export default function ServicesOverview() {
  return (
    <section
      id="what-we-do"
      className="section section-dark border-t border-line py-28 md:py-44"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow text-accent">What We Do</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display mt-4 text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.95]">
                A studio for
                <br />
                <span className="text-fg/55">brands and</span>
                <br />
                <span className="text-fg/55">stories.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-[420px] text-base leading-relaxed text-fg/65">
                Beyond the camera — a complete creative practice for clients who want
                visuals, voice, and reach to move together.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
              {items.map((it, i) => (
                <Reveal as="li" delay={0.1 + i * 0.08} key={it.title}>
                  <article className="group relative flex h-full flex-col justify-between gap-12 overflow-hidden border border-line bg-fg/[0.015] p-6 transition-[transform,border-color,background-color] duration-700 hover:-translate-y-1 hover:border-accent/60 hover:bg-fg/[0.03] md:p-8">
                    {/* number + gold icon */}
                    <header className="flex items-start justify-between">
                      <span className="eyebrow text-fg/45">{it.n}</span>
                      <it.Icon
                        aria-hidden
                        size={22}
                        strokeWidth={1.5}
                        className="text-accent opacity-85 transition-[transform,opacity] duration-700 ease-out group-hover:scale-110 group-hover:opacity-100"
                      />
                    </header>

                    <div>
                      <h3 className="display text-[clamp(1.4rem,2.2vw,1.85rem)] leading-tight text-fg">
                        {it.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-fg/65">
                        {it.body}
                      </p>
                    </div>

                    {/* gold accent rule that slides in on hover */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100"
                    />
                  </article>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
