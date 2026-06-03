import type { Metadata } from 'next'
import { Fraunces, Schibsted_Grotesk } from 'next/font/google'
import SmoothScroll from '@/components/SmoothScroll'
import './globals.css'

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  axes: ['opsz', 'SOFT'],
})

const sans = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Capture The Moment — Wedding & Portrait Photography, Cinematic Video | Rio Grande Valley',
  description:
    'Sammy Cruz — wedding and portrait photography and cinematic video in the Rio Grande Valley and Brownsville, TX. Editorial, warm, and timeless.',
  openGraph: {
    title: 'Capture The Moment',
    description: 'Wedding & portrait photography, cinematic video — Rio Grande Valley.',
    type: 'website',
  },
  metadataBase: new URL('https://capturethemoment.com'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="grain">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
