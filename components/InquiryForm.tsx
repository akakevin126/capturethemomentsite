'use client'

import { useState } from 'react'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const serviceTypes = [
  'Wedding',
  'Portrait',
  'Family',
  'Event',
  'Commercial / Video',
  'Other',
]

export default function InquiryForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    serviceType: '',
    eventDate: '',
    message: '',
    smsConsent: false,
  })

  const update = (k: keyof typeof form, v: string | boolean) =>
    setForm((f) => ({ ...f, [k]: v }))

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)

    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.serviceType) {
      setErrorMsg('Please fill in name, email, phone, and service type.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setErrorMsg('That email doesn’t look right.')
      return
    }
    if (!form.smsConsent) {
      setErrorMsg('Please agree to the SMS consent so we can follow up.')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          source: typeof window !== 'undefined' ? window.location.href : '',
        }),
      })
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({ error: '' }))
        throw new Error(error || `Request failed (${res.status})`)
      }
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-accent/40 bg-bg/40 p-10 text-center md:p-16">
        <p className="eyebrow text-accent">Thanks — got it</p>
        <h3 className="display mt-4 text-[clamp(2rem,4.5vw,3.5rem)] text-fg">
          Your inquiry is on its way to Sammy.
        </h3>
        <p className="mt-6 text-base text-fg/70">
          Expect a reply within 1–2 business days. For urgent dates, text{' '}
          <a className="accent-underline text-fg" href="tel:+14752368788">
            (475) 236-8788
          </a>{' '}
          directly.
        </p>
      </div>
    )
  }

  const inputCls =
    'w-full rounded-md border border-fg/15 bg-transparent px-4 py-3.5 text-base text-fg placeholder-fg/35 outline-none transition-colors focus:border-accent focus:bg-fg/[0.03]'
  const labelCls = 'mb-2 block text-[11px] uppercase tracking-[0.22em] text-fg/55'

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelCls}>
            Full name *
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            required
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            Email *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>
            Phone *
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="serviceType" className={labelCls}>
            Service *
          </label>
          <select
            id="serviceType"
            required
            value={form.serviceType}
            onChange={(e) => update('serviceType', e.target.value)}
            className={`${inputCls} appearance-none [color-scheme:dark]`}
          >
            <option value="" disabled>
              Choose…
            </option>
            {serviceTypes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="eventDate" className={labelCls}>
            Event date
          </label>
          <input
            id="eventDate"
            type="date"
            value={form.eventDate}
            onChange={(e) => update('eventDate', e.target.value)}
            className={`${inputCls} [color-scheme:dark]`}
          />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="message" className={labelCls}>
            Tell Sammy about your moment
          </label>
          <textarea
            id="message"
            rows={5}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            className={inputCls}
            placeholder="Date, location, what you’re envisioning…"
          />
        </div>
      </div>

      <label className="flex items-start gap-3 pt-2 text-sm text-fg/65">
        <input
          type="checkbox"
          checked={form.smsConsent}
          onChange={(e) => update('smsConsent', e.target.checked)}
          className="mt-1 h-4 w-4 rounded border border-fg/30 bg-transparent accent-[var(--accent)]"
          aria-required="true"
        />
        <span>
          By submitting, you agree to receive calls and texts from Capture The Moment
          about your inquiry. Msg & data rates may apply. Reply <strong>STOP</strong>{' '}
          to opt out.
        </span>
      </label>

      {errorMsg && (
        <p role="alert" className="text-sm text-red-400">
          {errorMsg}
        </p>
      )}

      <div className="flex flex-col items-start gap-4 pt-2 md:flex-row md:items-center md:justify-between">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center gap-3 rounded-full bg-fg px-8 py-4 text-[12px] uppercase tracking-[0.22em] text-fg-ink transition-colors hover:bg-accent hover:text-fg-ink disabled:opacity-60"
        >
          {status === 'submitting' ? 'Sending…' : 'Send Inquiry'}
          <span aria-hidden>→</span>
        </button>
        <p className="text-[11px] uppercase tracking-[0.22em] text-fg/45">
          Or text:{' '}
          <a className="accent-underline text-fg/85" href="tel:+14752368788">
            (475) 236-8788
          </a>
        </p>
      </div>
    </form>
  )
}
