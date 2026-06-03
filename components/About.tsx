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
    <section id="about" ref={wrapRef} className="section section-dark relative overflow-hidden border-t border-line py-28 md:py-44">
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
          <div className="relative -mt-24 ml-auto w-[55%] aspect-[4/5] overflow-hidden border-[6px] border-bg md:-mt-32 md:w-[60%]">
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
            <p className="eyebrow text-fg/55">About — Sammy Cruz</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="display mt-4 text-[clamp(2.5rem,6vw,5.25rem)]">
              I tell the story
              <br />
              <span className="text-fg/55">of the day —</span>
              <br />
              as it happens.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 max-w-[560px] space-y-5 text-base leading-relaxed text-fg/75">
              <p>
                I'm Sammy — born and raised in the Rio Grande Valley. For years I've
                been photographing the people, places, and quiet in-between moments
                that make this part of Texas feel like home.
              </p>
              <p>
                My approach is editorial but unposed. I document the way the light
                falls, the way you actually laugh, the way your grandmother holds your
                hand. The result feels less like portfolio work and more like a memory
                you can hold.
              </p>
              <p>
                Based in Brownsville, available across the Valley and beyond.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <a
              href="#inquiry"
              className="accent-underline mt-12 inline-block text-[12px] uppercase tracking-[0.22em] text-fg"
            >
              Start your inquiry →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
