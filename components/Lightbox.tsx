'use client'

import { useEffect } from 'react'
import Image from 'next/image'

export type LightboxImage = { src: string; alt: string }

type Props = {
  images: LightboxImage[]
  index: number | null
  onClose: () => void
  onIndexChange: (i: number) => void
}

export default function Lightbox({ images, index, onClose, onIndexChange }: Props) {
  const open = index !== null

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onIndexChange((index! + 1) % images.length)
      if (e.key === 'ArrowLeft') onIndexChange((index! - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, index, images.length, onClose, onIndexChange])

  if (!open) return null

  const img = images[index!]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/95 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute right-5 top-5 z-10 rounded-full border border-fg/30 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-fg/85 hover:border-accent hover:text-accent"
      >
        Close ✕
      </button>

      <button
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation()
          onIndexChange((index! - 1 + images.length) % images.length)
        }}
        className="absolute left-3 z-10 h-12 w-12 rounded-full border border-fg/30 text-fg/85 hover:border-accent hover:text-accent md:left-8"
      >
        ←
      </button>
      <button
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation()
          onIndexChange((index! + 1) % images.length)
        }}
        className="absolute right-3 z-10 h-12 w-12 rounded-full border border-fg/30 text-fg/85 hover:border-accent hover:text-accent md:right-8"
      >
        →
      </button>

      <div
        className="relative h-[80vh] w-[92vw] max-w-[1400px]"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="92vw"
          className="object-contain"
          quality={92}
        />
      </div>

      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.22em] text-fg/55">
        {index! + 1} / {images.length}
      </p>
    </div>
  )
}
