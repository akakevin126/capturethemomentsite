import { NextResponse } from 'next/server'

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

    const webhook = process.env.GHL_WEBHOOK_URL
    if (!webhook) {
      console.error('GHL_WEBHOOK_URL is not configured')
      return NextResponse.json(
        { error: 'Server is not configured to receive inquiries yet.' },
        { status: 500 }
      )
    }

    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: fullName,
        email,
        phone,
        service_type: serviceType,
        event_date: eventDate ?? '',
        message: message ?? '',
        sms_consent: !!smsConsent,
        source: source ?? 'capturethemoment.com',
        tags: [
          'Website Inquiry',
          `Service: ${serviceType}`,
          'SMS Opt-In',
        ],
      }),
    })

    if (!res.ok) {
      const detail = await res.text().catch(() => '')
      throw new Error(`GHL webhook ${res.status} ${detail.slice(0, 200)}`)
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
