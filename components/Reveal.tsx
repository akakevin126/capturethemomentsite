'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

type Props = {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
  as?: keyof JSX.IntrinsicElements
}

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
  as: Tag = 'div',
}: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el, { opacity: 1, y: 0, filter: 'blur(0px)' })
      return
    }

    // Start from the inline hidden state (set via JSX style for SSR/no-FOUC)
    gsap.set(el, { opacity: 0, y, filter: 'blur(12px)' })

    const animateIn = () => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.1,
        ease: 'power3.out',
        delay,
      })
    }

    // IntersectionObserver — far more reliable than ScrollTrigger + Lenis here.
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            animateIn()
            obs.disconnect()
            break
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    )

    obs.observe(el)

    // Safety: if the element is already inside the viewport on mount
    // (e.g. user navigates to anchor mid-page), force the reveal.
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      animateIn()
      obs.disconnect()
    }

    return () => obs.disconnect()
  }, [delay, y])

  return (
    // @ts-expect-error — dynamic tag
    <Tag ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </Tag>
  )
}
