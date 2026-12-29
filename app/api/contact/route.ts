import { NextResponse } from "next/server"
import { site } from "@/lib/site"

/**
 * Contact form → Félicien's inbox.
 *
 * Delivery, in order:
 *  1. Resend, when RESEND_API_KEY is set (optional CONTACT_FROM, a sender on a verified domain).
 *  2. Otherwise FormSubmit (no account): the very first message makes FormSubmit send
 *     a one-time activation mail to the inbox; once it is confirmed, every message is delivered.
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

async function sendWithFormSubmit(data: { name: string; email: string; message: string }) {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: site.url,
      Referer: `${site.url}/`,
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      message: data.message,
      _subject: `Portfolio · ${data.name}`,
      _replyto: data.email,
      _template: "box",
      _captcha: "false",
    }),
  })
  if (!res.ok) return false
  const body = (await res.json().catch(() => null)) as { success?: string | boolean } | null
  return body?.success === true || body?.success === "true"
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

  try {
    const key = process.env.RESEND_API_KEY
    const sent = key ? await sendWithResend(key, data) : await sendWithFormSubmit(data)
    return NextResponse.json({ ok: sent }, { status: sent ? 200 : 502 })
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 })
  }
}
