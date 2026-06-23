'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import HeadlineReveal from './HeadlineReveal'
import MagneticCTA from './MagneticCTA'

export default function Hero() {
  const [hasReel, setHasReel] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Probe for an optional /video/reel.mp4 — auto-swap when present.
  useEffect(() => {
    let cancelled = false
    fetch('/video/reel.mp4', { method: 'HEAD' })
      .then((r) => {
        if (!cancelled && r.ok) setHasReel(true)
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section id="top" className="section section-dark relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {/* Background media */}
      <div className="absolute inset-0">
        {hasReel ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster="/img/sammy-in-action.jpg"
          >
            <source src="/video/reel.mp4" type="video/mp4" />
          </video>
        ) : (
          <div className="kenburns absolute inset-0">
            <Image
              src="/img/sammy-in-action.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: '50% 35%' }}
              quality={85}
            />
          </div>
        )}
        {/* Legibility scrim — sits BETWEEN media and content */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        {/* Vignette + bottom blend into next section */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_30%,rgba(0,0,0,0.55)_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-24 pt-32 md:px-10 md:pb-32">
        <div className="max-w-[920px]">
          <p className="eyebrow mb-6 text-fg/70">Capture The Moment · Stratford, CT</p>
          <HeadlineReveal
            lines={['Capture', 'The Moment.']}
            className="display text-[clamp(3.5rem,11vw,10.5rem)]"
          />
          <p className="mt-8 max-w-[520px] text-base leading-relaxed text-fg/80 md:text-lg">
            Wedding & portrait photography, cinematic video.
            <br />
            Based in Stratford, Connecticut — for stories that last.
          </p>
          <div className="mt-10 flex items-center gap-8">
            <MagneticCTA
              href="#inquiry"
              className="inline-flex items-center gap-3 rounded-full bg-fg px-7 py-4 text-[12px] uppercase tracking-[0.22em] text-fg-ink transition-colors hover:bg-accent hover:text-fg-ink"
            >
              Book a Session
              <span aria-hidden>→</span>
            </MagneticCTA>
            <a
              href="#work"
              className="accent-underline text-[12px] uppercase tracking-[0.22em] text-fg/85"
            >
              See the work
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <div className="flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-fg/55">
          <span>Scroll</span>
          <span className="block h-10 w-px bg-fg/30">
            <span className="block h-3 w-px animate-[scrollcue_2.4s_ease-in-out_infinite] bg-accent" />
          </span>
        </div>
      </div>

      <style jsx>{`
        @keyframes scrollcue {
          0%, 100% { transform: translateY(0); opacity: 0.2; }
          50% { transform: translateY(28px); opacity: 1; }
        }
      `}</style>
    </section>
  )
}
