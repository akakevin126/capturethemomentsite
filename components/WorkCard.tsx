'use client'

import Image from 'next/image'

type Props = {
  src: string
  alt: string
  caption?: string
  className?: string
  sizes?: string
  onClick?: () => void
  priority?: boolean
}

export default function WorkCard({
  src,
  alt,
  caption,
  className = '',
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
  onClick,
  priority = false,
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`work-card group relative block w-full overflow-hidden bg-bg text-left ${className}`}
      aria-label={`Open ${alt}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        quality={82}
        placeholder="empty"
      />
      {caption && (
        <span className="pointer-events-none absolute inset-x-4 bottom-4 z-10 translate-y-3 text-[11px] uppercase tracking-[0.22em] text-fg opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          {caption}
        </span>
      )}
      <span className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-bg/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
    </button>
  )
}
