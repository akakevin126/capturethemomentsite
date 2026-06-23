import Reveal from './Reveal'
import InquiryForm from './InquiryForm'

export default function Inquiry() {
  return (
    <section id="inquiry" className="section section-dark border-t border-line py-28 md:py-44">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow text-accent">Inquire</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="display mt-4 text-[clamp(2.5rem,6.5vw,5.5rem)] leading-[0.95]">
                Let's capture
                <br />
                <span className="text-fg/55">your moment.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-[420px] text-base leading-relaxed text-fg/65">
                A few details and Sammy will get back to you personally within 1–2
                business days.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <dl className="mt-12 space-y-5 text-sm text-fg/80">
                <div className="flex gap-6">
                  <dt className="w-16 text-fg/45">Call</dt>
                  <dd>
                    <a className="accent-underline" href="tel:+14752368788">
                      +1 (475) 236-8788
                    </a>
                  </dd>
                </div>
                <div className="flex gap-6">
                  <dt className="w-16 text-fg/45">Email</dt>
                  <dd>
                    <a className="accent-underline" href="mailto:photographer.sammy37@gmail.com">
                      photographer.sammy37@gmail.com
                    </a>
                  </dd>
                </div>
                <div className="flex gap-6">
                  <dt className="w-16 text-fg/45">Studio</dt>
                  <dd>Stratford, CT · Fairfield County</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={0.15}>
              <div className="relative rounded-3xl border border-accent/30 bg-gradient-to-b from-fg/[0.02] to-transparent p-6 md:p-10">
                <InquiryForm />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
