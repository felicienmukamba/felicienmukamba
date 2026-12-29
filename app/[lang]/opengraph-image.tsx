import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { getDictionary } from "@/lib/dictionaries"
import { isLocale } from "@/lib/i18n"
import { site } from "@/lib/site"

export const alt = "Félicien Mukamba — Software Engineer & AI Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const t = getDictionary(isLocale(lang) ? lang : "en")
  const avatar = await readFile(join(process.cwd(), "public", site.avatar))
  const avatarSrc = `data:image/jpeg;base64,${avatar.toString("base64")}`
  const host = site.url.replace(/^https?:\/\//, "")

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b0c10",
          backgroundImage:
            "radial-gradient(circle at 85% 12%, rgba(255,106,61,0.5), transparent 42%), radial-gradient(circle at 8% 100%, rgba(63,224,208,0.2), transparent 40%)",
          color: "#f4f1ea",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatarSrc}
            width={120}
            height={120}
            style={{ borderRadius: 32, border: "2px solid rgba(255,255,255,0.15)", objectFit: "cover" }}
            alt=""
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: -1.5 }}>{site.name}</div>
            <div style={{ fontSize: 24, color: "#ffb08a", marginTop: 6 }}>{t.hero.eyebrow}</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 68, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1.05 }}>
          <span>{t.hero.headlineStart}</span>
          <span style={{ color: "#ffb08a" }}>
            {t.hero.headlineAccent} {t.hero.headlineEnd}
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, color: "#b9b1a6" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: "#4ade80" }} />
            {t.hero.available}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <svg width="44" height="44" viewBox="0 0 64 64">
              <rect width="64" height="64" rx="16" fill="#151619" />
              <path d="M13 49V15h11l8 13 8-13h11v34" fill="none" stroke="#FF7A45" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M13 32h8" fill="none" stroke="#F4F1EA" strokeWidth="5.2" strokeLinecap="round" />
              <circle cx="32" cy="45" r="3.4" fill="#3FE0D0" />
            </svg>
            {host}
          </div>
        </div>
      </div>
    ),
    size,
  )
}
