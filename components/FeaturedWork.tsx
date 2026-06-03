'use client'

import { useState } from 'react'
import Reveal from './Reveal'
import WorkCard from './WorkCard'
import HorizontalGallery from './HorizontalGallery'
import Lightbox, { type LightboxImage } from './Lightbox'

const weddings: LightboxImage[] = [
  { src: '/img/wedding-kiss.jpg', alt: 'A wedding kiss at golden hour' },
  { src: '/img/love.jpg', alt: 'A tender moment between newlyweds' },
  { src: '/img/wedding-ring.jpg', alt: 'Wedding bands on linen' },
  { src: '/img/engagement-ring.jpg', alt: 'Engagement ring close-up' },
  { src: '/img/ring-showoff.jpg', alt: 'Showing off the ring' },
  { src: '/img/portrait-wedding.jpg', alt: 'A wedding portrait' },
]

const portraits: LightboxImage[] = [
  { src: '/img/portrait-woman.jpg', alt: 'Portrait, natural light' },
  { src: '/img/portrait-woman-2.jpg', alt: 'Portrait in studio tone' },
  { src: '/img/portrait-key.jpg', alt: 'Portrait, dramatic key light' },
  { src: '/img/family.jpg', alt: 'Family portrait' },
]

const lifestyle: LightboxImage[] = [
  { src: '/img/barber-shot.jpg', alt: 'Barber shop, editorial' },
  { src: '/img/cool-kids.jpg', alt: 'Cool kids on the block' },
  { src: '/img/smoker.jpg', alt: 'Editorial smoke study' },
  { src: '/img/studio.jpg', alt: 'In the studio' },
]

export default function FeaturedWork() {
  const [box, setBox] = useState<{ set: LightboxImage[]; index: number | null }>({
    set: [],
    index: null,
  })

  const openLightbox = (set: LightboxImage[], i: number) => setBox({ set, index: i })
  const closeLightbox = () => setBox((b) => ({ ...b, index: null }))

  return (
    <section id="work" className="section section-dark border-t border-line">
      {/* === WEDDINGS — pinned horizontal === */}
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-28 md:px-10 md:pt-36">
        <div className="flex items-end justify-between gap-8">
          <Reveal>
            <p className="eyebrow text-fg/55">01 — Featured Work</p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="hidden text-[12px] uppercase tracking-[0.22em] text-fg/45 md:block">
              Scroll →
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <h2 className="display mt-4 text-[clamp(2.5rem,7vw,6rem)]">Weddings.</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-[520px] text-base leading-relaxed text-fg/65">
            Ceremonies, first looks, and quiet moments — shot like a film. Every story
            of a wedding day, told without missing a frame.
          </p>
        </Reveal>
      </div>

      <HorizontalGallery
        items={weddings}
        onItemClick={(i) => openLightbox(weddings, i)}
      />

      {/* === PORTRAITS === */}
      <div className="mx-auto max-w-[1400px] px-5 pt-32 md:px-10 md:pt-44">
        <Reveal>
          <p className="eyebrow text-fg/55">02</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="display mt-4 text-[clamp(2.5rem,7vw,6rem)]">Portraits.</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-[520px] text-base leading-relaxed text-fg/65">
            Individual, family, and editorial sessions. Considered light, honest
            expression, a small archive of who you are right now.
          </p>
        </Reveal>

        {/* Asymmetric grid */}
        <div className="mt-14 grid grid-cols-12 gap-4 md:gap-6">
          <Reveal className="col-span-12 md:col-span-7" delay={0.05}>
            <WorkCard
              src={portraits[0].src}
              alt={portraits[0].alt}
              caption="Studio, natural"
              className="aspect-[4/5]"
              sizes="(min-width: 768px) 58vw, 100vw"
              onClick={() => openLightbox(portraits, 0)}
            />
          </Reveal>
          <div className="col-span-12 grid grid-cols-2 gap-4 md:col-span-5 md:gap-6">
            <Reveal delay={0.1}>
              <WorkCard
                src={portraits[1].src}
                alt={portraits[1].alt}
                caption="Editorial"
                className="aspect-[3/4]"
                sizes="(min-width: 768px) 29vw, 50vw"
                onClick={() => openLightbox(portraits, 1)}
              />
            </Reveal>
            <Reveal delay={0.15}>
              <WorkCard
                src={portraits[2].src}
                alt={portraits[2].alt}
                caption="Key light"
                className="aspect-[3/4]"
                sizes="(min-width: 768px) 29vw, 50vw"
                onClick={() => openLightbox(portraits, 2)}
              />
            </Reveal>
            <Reveal className="col-span-2" delay={0.2}>
              <WorkCard
                src={portraits[3].src}
                alt={portraits[3].alt}
                caption="Family"
                className="aspect-[16/10]"
                sizes="(min-width: 768px) 58vw, 100vw"
                onClick={() => openLightbox(portraits, 3)}
              />
            </Reveal>
          </div>
        </div>
      </div>

      {/* === LIFESTYLE === */}
      <div className="mx-auto max-w-[1400px] px-5 pt-32 pb-32 md:px-10 md:pt-44 md:pb-44">
        <Reveal>
          <p className="eyebrow text-fg/55">03</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="display mt-4 text-[clamp(2.5rem,7vw,6rem)]">Lifestyle.</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-[520px] text-base leading-relaxed text-fg/65">
            Editorial, commercial, and personal projects from the Valley — a feeling
            of place, character, and warmth.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-12 gap-4 md:gap-6">
          <Reveal className="col-span-6 md:col-span-3" delay={0.05}>
            <WorkCard
              src={lifestyle[0].src}
              alt={lifestyle[0].alt}
              caption="Barber"
              className="aspect-[3/4]"
              sizes="(min-width: 768px) 25vw, 50vw"
              onClick={() => openLightbox(lifestyle, 0)}
            />
          </Reveal>
          <Reveal className="col-span-6 md:col-span-6" delay={0.1}>
            <WorkCard
              src={lifestyle[1].src}
              alt={lifestyle[1].alt}
              caption="Cool kids"
              className="aspect-[4/5] md:aspect-[3/4]"
              sizes="(min-width: 768px) 50vw, 50vw"
              onClick={() => openLightbox(lifestyle, 1)}
            />
          </Reveal>
          <Reveal className="col-span-6 md:col-span-3" delay={0.15}>
            <WorkCard
              src={lifestyle[2].src}
              alt={lifestyle[2].alt}
              caption="Smoke study"
              className="aspect-[3/4]"
              sizes="(min-width: 768px) 25vw, 50vw"
              onClick={() => openLightbox(lifestyle, 2)}
            />
          </Reveal>
          <Reveal className="col-span-12" delay={0.2}>
            <WorkCard
              src={lifestyle[3].src}
              alt={lifestyle[3].alt}
              caption="Studio"
              className="aspect-[16/8]"
              sizes="100vw"
              onClick={() => openLightbox(lifestyle, 3)}
            />
          </Reveal>
        </div>
      </div>

      <Lightbox
        images={box.set}
        index={box.index}
        onClose={closeLightbox}
        onIndexChange={(i) => setBox((b) => ({ ...b, index: i }))}
      />
    </section>
  )
}
