import Image from 'next/image'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="section section-dark border-t border-line">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 py-16 md:grid-cols-12 md:gap-8 md:px-10 md:py-24">
        <div className="md:col-span-5">
          <Image
            src="/img/logo.png"
            alt="Capture The Moment"
            width={180}
            height={48}
            className="h-9 w-auto"
          />
          <p className="mt-6 max-w-[360px] text-sm leading-relaxed text-fg/60">
            Wedding and portrait photography, cinematic video — by Sammy Cruz, based in
            Stratford, Connecticut.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-4 text-fg/45">Reach Sammy</p>
          <ul className="space-y-2 text-sm text-fg/80">
            <li>
              <a className="accent-underline" href="tel:+14752368788">
                +1 (475) 236-8788
              </a>
            </li>
            <li>
              <a className="accent-underline" href="mailto:photographer.sammy37@gmail.com">
                photographer.sammy37@gmail.com
              </a>
            </li>
            <li className="text-fg/55">Stratford, CT · Fairfield County</li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="eyebrow mb-4 text-fg/45">Follow</p>
          <ul className="space-y-2 text-sm text-fg/80">
            <li>
              <a
                className="accent-underline"
                href="https://www.instagram.com/photographer__sammy/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                className="accent-underline"
                href="https://www.facebook.com/sammy.cruz.15578"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="eyebrow mb-4 text-fg/45">Site</p>
          <ul className="space-y-2 text-sm text-fg/80">
            <li>
              <a className="accent-underline" href="#work">
                Work
              </a>
            </li>
            <li>
              <a className="accent-underline" href="#services">
                Services
              </a>
            </li>
            <li>
              <a className="accent-underline" href="#about">
                About
              </a>
            </li>
            <li>
              <a className="accent-underline" href="#inquiry">
                Inquiry
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 py-6 text-[11px] uppercase tracking-[0.18em] text-fg/45 md:flex-row md:items-center md:justify-between md:px-10">
          <p>© {year} Capture The Moment. All rights reserved.</p>
          <p className="max-w-[640px] normal-case tracking-normal text-fg/40">
            By submitting an inquiry, you consent to receive calls and texts from
            Capture The Moment regarding your request. Msg & data rates may apply.
            Reply STOP to opt out.
          </p>
        </div>
      </div>
    </footer>
  )
}
