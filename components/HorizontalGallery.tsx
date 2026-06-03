'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

type Item = { src: string; alt: string; caption?: string }

type Props = {
  items: Item[]
  onItemClick?: (i: number) => void
}

export default function HorizontalGallery({ items, onItemClick }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const track = trackRef.current
    if (!wrap || !track) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // On mobile we let it scroll natively (no pin).
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    if (isMobile) return

    const ctx = gsap.context(() => {
      const distance = () => track.scrollWidth - wrap.clientWidth

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    }, wrap)

    return () => ctx.revert()
  }, [items.length])

  return (
    <div ref={wrapRef} className="relative h-[80vh] w-full overflow-hidden">
      <div
        ref={trackRef}
        className="flex h-full items-center gap-4 px-5 md:gap-6 md:px-10 md:overflow-visible"
        style={{ width: 'max-content' }}
      >
        {items.map((it, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onItemClick?.(i)}
            className="work-card group relative h-[65vh] overflow-hidden bg-bg"
            style={{
              width: i % 3 === 1 ? 'min(46vw, 700px)' : 'min(36vw, 540px)',
              aspectRatio: 'auto',
            }}
            aria-label={`Open ${it.alt}`}
          >
            <Image
              src={it.src}
              alt={it.alt}
              fill
              sizes="46vw"
              className="object-cover"
              quality={82}
            />
            <span className="pointer-events-none absolute inset-x-5 bottom-5 z-10 translate-y-3 text-[11px] uppercase tracking-[0.22em] text-fg opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {it.caption ?? it.alt}
            </span>
            <span className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-bg/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </button>
        ))}
      </div>
    </div>
  )
}
