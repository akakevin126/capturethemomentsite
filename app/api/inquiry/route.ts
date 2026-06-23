import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export const runtime = 'nodejs'

type InquiryBody = {
  fullName?: string
  email?: string
  phone?: string
  serviceType?: string
  eventDate?: string
  message?: string
  smsConsent?: boolean
  source?: string
}

function esc(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(req: Request) {
  try {
    const data = (await req.json()) as InquiryBody
    const {
      fullName,
      email,
      phone,
      serviceType,
      eventDate,
      message,
      smsConsent,
      source,
    } = data

    if (!fullName || !email || !phone || !serviceType || !smsConsent) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const apiKey = process.env.RESEND_API_KEY
    const to = process.env.LEAD_TO_EMAIL
    if (!apiKey || !to) {
      console.error('Missing RESEND_API_KEY or LEAD_TO_EMAIL env var')
      return NextResponse.json(
        { error: 'Server is not configured to receive inquiries yet.' },
        { status: 500 }
      )
    }

    const resend = new Resend(apiKey)

    const subject = `New inquiry — ${fullName} (${serviceType})`
    const lines: Array<[string, string]> = [
      ['Name', fullName],
      ['Email', email],
      ['Phone', phone],
      ['Service', serviceType],
      ['Event date', eventDate || '—'],
      ['SMS consent', smsConsent ? 'Yes' : 'No'],
      ['Source', source || 'capturethemoment.com'],
    ]
    const rows = lines
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 14px 6px 0;color:#8a8178;font:500 11px/1.4 system-ui;text-transform:uppercase;letter-spacing:0.18em;vertical-align:top;white-space:nowrap;">${esc(
            k
          )}</td><td style="padding:6px 0;color:#1a1714;font:400 15px/1.5 system-ui;">${esc(
            v
          )}</td></tr>`
      )
      .join('')

    const messageBlock = message
      ? `<p style="margin:24px 0 0;padding-top:18px;border-top:1px solid #e6e0d4;color:#1a1714;font:400 15px/1.6 system-ui;white-space:pre-wrap;">${esc(
          message
        )}</p>`
      : ''

    const html = `
<!doctype html>
<html><body style="margin:0;padding:24px;background:#f4efe7;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #e6e0d4;">
    <tr><td style="padding:28px 32px 16px;border-bottom:1px solid #e6e0d4;">
      <p style="margin:0;color:#c9a16b;font:500 11px/1.4 system-ui;text-transform:uppercase;letter-spacing:0.22em;">Capture The Moment</p>
      <h1 style="margin:8px 0 0;color:#1a1714;font:400 22px/1.3 Georgia,serif;">New inquiry from the website</h1>
    </td></tr>
    <tr><td style="padding:24px 32px 32px;">
      <table role="presentation" cellpadding="0" cellspacing="0">${rows}</table>
      ${messageBlock}
    </td></tr>
  </table>
</body></html>`

    const text = [
      `New inquiry — Capture The Moment`,
      ``,
      ...lines.map(([k, v]) => `${k}: ${v}`),
      ``,
      message ? `Message:\n${message}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const { error } = await resend.emails.send({
      from: 'Capture The Moment <onboarding@resend.dev>',
      to: [to],
      replyTo: email,
      subject,
      html,
      text,
    })

    if (error) {
      console.error('Resend error', error)
      throw new Error('Email delivery failed')
    }

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('inquiry error', e)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again or text us directly.' },
      { status: 500 }
    )
  }
}
