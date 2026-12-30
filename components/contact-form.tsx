"use client"

import { ArrowRight, Check } from "lucide-react"
import { useRef, useState, type FormEvent } from "react"
import { site } from "@/lib/site"

type Labels = {
  name: string
  email: string
  message: string
  send: string
  sending: string
  success: string
  error: string
  placeholder: string
}

const field =
  "mt-2 w-full rounded-[9px] border border-line-strong bg-background/70 px-4 text-[15px] outline-none transition-colors placeholder:text-subtle-foreground focus:border-accent focus-visible:ring-2 focus-visible:ring-accent/30"

/** FormSubmit only accepts posts made from a browser, so the fallback runs client-side. */
async function sendFromBrowser(data: Record<string, FormDataEntryValue>) {
  const name = String(data.name ?? "")
  const email = String(data.email ?? "")
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name,
      email,
      message: String(data.message ?? ""),
      _subject: `Portfolio · ${name}`,
      _replyto: email,
      _template: "box",
      _captcha: "false",
    }),
  })
  const body = (await res.json().catch(() => null)) as { success?: string | boolean } | null
  return res.ok && (body?.success === true || body?.success === "true")
}

export function ContactForm({ labels }: { labels: Labels }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const started = useRef(Date.now())

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setState("sending")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsed: Date.now() - started.current }),
      })
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; fallback?: boolean }
      const sent = body.ok ? true : body.fallback ? await sendFromBrowser(data) : false
      if (sent) {
        setState("sent")
        form.reset()
      } else {
        setState("error")
      }
    } catch {
      setState("error")
    }
  }

  if (state === "sent") {
    return (
      <p role="status" className="flex items-center gap-3 rounded-[9px] border border-success/40 px-5 py-6 text-[16px]">
        <Check className="size-5 shrink-0 text-success" aria-hidden />
        {labels.success}
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[13px] font-medium">
          {labels.name}
          <input name="name" required maxLength={120} autoComplete="name" className={`${field} h-12`} />
        </label>
        <label className="block text-[13px] font-medium">
          {labels.email}
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={`${field} h-12`} />
        </label>
      </div>
      <label className="block text-[13px] font-medium">
        {labels.message}
        <textarea name="message" required minLength={2} maxLength={5000} rows={5} placeholder={labels.placeholder} className={`${field} resize-y py-3 leading-relaxed`} />
      </label>
      {/* Honeypot: hidden from people, filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={state === "sending"}
          className="group inline-flex h-12 items-center gap-2 rounded-[9px] bg-foreground px-6 text-[15px] font-medium text-background transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
        >
          {state === "sending" ? labels.sending : labels.send}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </button>
        {state === "error" && (
          <p role="alert" className="text-[14px] text-muted-foreground">
            {labels.error}{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-foreground underline underline-offset-4">
              {site.email}
            </a>
          </p>
        )}
      </div>
    </form>
  )
}
