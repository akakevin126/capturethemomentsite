'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Reveal from './Reveal'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function About() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const img = imgRef.current
    if (!wrap || !img) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { y: -60 },
        {
          y: 60,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, wrap)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={wrapRef} className="section section-cream relative overflow-hidden border-t border-[var(--line-ink)] py-28 md:py-44">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 md:grid-cols-12 md:gap-16 md:px-10">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <div ref={imgRef} className="absolute inset-x-0 -top-16 -bottom-16">
              <Image
                src="/img/sammy-portrait.jpg"
                alt="Sammy Cruz, portrait"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
                quality={85}
              />
            </div>
          </div>
          <div className="relative -mt-24 ml-auto w-[55%] aspect-[4/5] overflow-hidden border-[6px] border-bg-cream md:-mt-32 md:w-[60%]">
            <Image
              src="/img/sammy-filming.jpg"
              alt="Sammy behind the camera"
              fill
              sizes="(min-width: 768px) 24vw, 60vw"
              className="object-cover"
              quality={82}
            />
          </div>
        </div>

        <div className="md:col-span-7 md:pl-8">
          <Reveal>
            <p className="eyebrow text-fg-ink/55">About — Sammy Cruz</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display mt-4 text-[clamp(2.5rem,6vw,5.25rem)] text-fg-ink">
              I tell the story
              <br />
              <span className="text-fg-ink/55">of the day —</span>
              <br />
              as it happens.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 max-w-[600px] space-y-5 text-base leading-relaxed text-fg-ink/75">
              <p className="text-lg text-fg-ink/85">
                We believe every brand and every moment has a story. With a strong eye
                for detail, modern techniques, and a results-driven mindset, we work
                closely with our clients to bring their vision to life — authentic,
                memorable, and effective.
              </p>
              <p>
                Based in Stratford, Connecticut and serving clients across Fairfield
                County and beyond — Capture The Moment is led by Sammy Cruz, a
                photographer, filmmaker, and creative partner for people who care how
                their story is told.
              </p>
            </div>
          </Reveal>

          {/* Mission + Vision — two refined cards on cream */}
          <Reveal delay={0.3}>
            <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border-y border-[var(--line-ink)] bg-[var(--line-ink)] md:grid-cols-2">
              <article className="bg-bg-cream p-7 md:p-10">
                <p className="eyebrow text-accent">Our Mission</p>
                <p className="display mt-4 text-[clamp(1.4rem,2.1vw,1.85rem)] leading-snug text-fg-ink">
                  To capture meaningful moments and turn them into high-quality visual
                  content that inspires, connects, and converts.
                </p>
              </article>
              <article className="bg-bg-cream p-7 md:p-10">
                <p className="eyebrow text-accent">Our Vision</p>
                <p className="display mt-4 text-[clamp(1.4rem,2.1vw,1.85rem)] leading-snug text-fg-ink">
                  To become a trusted creative partner for brands and individuals by
                  delivering impactful visuals and smart digital marketing that leave a
                  lasting impression.
                </p>
              </article>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <a
              href="#inquiry"
              className="accent-underline mt-12 inline-block text-[12px] uppercase tracking-[0.22em] text-fg-ink"
            >
              Start your inquiry →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
