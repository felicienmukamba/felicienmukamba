import { NextResponse } from "next/server"
import { site } from "@/lib/site"

/**
 * Contact form → Félicien's inbox.
 *
 * Delivery, in order:
 *  1. Resend, when RESEND_API_KEY is set (optional CONTACT_FROM, a sender on a verified domain).
 *  2. Otherwise the route answers `fallback: true` once the message is validated, and the
 *     browser posts it to FormSubmit itself (FormSubmit refuses calls from servers). The very
 *     first message makes FormSubmit mail a one-time "Activate Form" link to the inbox.
 */

export const runtime = "nodejs"

const MAX = { name: 120, email: 200, message: 5000 }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const recent = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const hits = (recent.get(ip) ?? []).filter((at) => now - at < 10 * 60_000)
  hits.push(now)
  recent.set(ip, hits)
  return hits.length > 5
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : ""
}

async function sendWithResend(key: string, data: { name: string; email: string; message: string }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [site.email],
      reply_to: data.email,
      subject: `Portfolio · ${data.name}`,
      text: `${data.message}\n\n— ${data.name} <${data.email}>`,
    }),
  })
  return res.ok
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  // Honeypot and a minimum fill time: bots fill every field and post at once.
  if (clean(payload.company, 200) || (typeof payload.elapsed === "number" && payload.elapsed < 2500)) {
    return NextResponse.json({ ok: true })
  }

  const data = {
    name: clean(payload.name, MAX.name),
    email: clean(payload.email, MAX.email),
    message: clean(payload.message, MAX.message),
  }
  if (!data.name || !EMAIL.test(data.email) || data.message.length < 2) {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 422 })
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  if (rateLimited(ip)) return NextResponse.json({ ok: false, reason: "rate" }, { status: 429 })

  const key = process.env.RESEND_API_KEY
  if (!key) return NextResponse.json({ ok: false, fallback: true })

  try {
    const sent = await sendWithResend(key, data)
    return NextResponse.json({ ok: sent, fallback: !sent }, { status: sent ? 200 : 502 })
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 })
  }
}
