'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

type Props = {
  lines: string[]
  className?: string
  stagger?: number
  delay?: number
}

export default function HeadlineReveal({
  lines,
  className = '',
  stagger = 0.12,
  delay = 0.2,
}: Props) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(el.querySelectorAll('.line-mask > span'), { y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.to(el.querySelectorAll('.line-mask > span'), {
        y: '0%',
        duration: 1.2,
        ease: 'power4.out',
        stagger,
        delay,
      })
    }, el)

    return () => ctx.revert()
  }, [stagger, delay])

  return (
    <h1 ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span>{line}</span>
        </span>
      ))}
    </h1>
  )
}
