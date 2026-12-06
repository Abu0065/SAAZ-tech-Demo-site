import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const SERVICES = new Set([
  'Telecom Network Infrastructure Rollout',
  'Full Turnkey Telecom Solutions',
  'Operations & Maintenance',
  'Managed Services',
  'Technical Support Services',
  'Telecom Implementation Solutions',
])

// Best-effort per-instance limiter. Use a shared store (Redis/Upstash) or WAF rule for real abuse control.
const hits = new Map<string, number[]>()
const WINDOW_MS = 10 * 60_000
const MAX_HITS = 5

function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_HITS
}

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : ''

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (limited(ip)) return NextResponse.json({ error: 'Too many requests. Try again later.' }, { status: 429 })

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: bots fill it, humans never see it. Pretend success.
  if (clean(body.website, 50)) return NextResponse.json({ ok: true })

  const data = {
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    email: clean(body.email, 200),
    phone: clean(body.phone, 20).replace(/\s/g, ''),
    service: clean(body.service, 80),
    message: clean(body.message, 4000),
  }

  const errors: Record<string, string> = {}
  if (!data.name) errors.name = 'Required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = 'Invalid email'
  if (!/^[2569]\d{7}$/.test(data.phone)) errors.phone = 'Enter a valid 8-digit Kuwait number'
  if (!SERVICES.has(data.service)) errors.service = 'Invalid selection'
  if (data.message.length < 10) errors.message = 'Please describe the requirement'
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 })

  const hook = process.env.INQUIRY_WEBHOOK_URL
  if (!hook) {
    console.error('INQUIRY_WEBHOOK_URL is not configured')
    return NextResponse.json({ error: 'Service unavailable.' }, { status: 503 })
  }

  try {
    const res = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, phone: `+965${data.phone}`, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    })
    if (!res.ok) throw new Error(`Webhook ${res.status}`)
  } catch (err) {
    console.error('Inquiry delivery failed', err)
    return NextResponse.json({ error: 'Could not send your request.' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
