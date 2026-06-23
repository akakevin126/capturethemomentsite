'use client'

import { useEffect, useState } from 'react'
import Reveal from './Reveal'

// Placeholder quotes — swap with real ones when collected.
const quotes = [
  {
    quote:
      'Sammy made our wedding feel like a film. Every photo we got back made us cry a little.',
    name: 'Future client',
    role: 'Wedding · Stratford',
  },
  {
    quote:
      'He sees moments other photographers miss. The candid shots are the ones we framed.',
    name: 'Future client',
    role: 'Family · Fairfield',
  },
  {
    quote:
      "Easiest creative I've ever worked with on set. And the footage is unreal.",
    name: 'Future client',
    role: 'Brand · New Haven',
  },
]

export default function Testimonials() {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI((v) => (v + 1) % quotes.length), 7000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="section section-cream border-t border-[var(--line-ink)] py-28 md:py-40">
      <div className="mx-auto max-w-[1100px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow text-fg-ink/55">Words from clients</p>
        </Reveal>

        <div className="relative mt-10 min-h-[260px] md:min-h-[200px]">
          {quotes.map((q, idx) => (
            <blockquote
              key={idx}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === idx ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              <p className="display text-[clamp(1.6rem,3.4vw,2.75rem)] text-fg-ink">
                <span className="text-accent">"</span>
                {q.quote}
                <span className="text-accent">"</span>
              </p>
              <footer className="mt-8 text-[12px] uppercase tracking-[0.22em] text-fg-ink/55">
                {q.name} <span className="text-accent">·</span> {q.role}
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-10 flex gap-3">
          {quotes.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Quote ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-[2px] w-10 transition-colors ${
                i === idx ? 'bg-fg-ink' : 'bg-fg-ink/20'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
