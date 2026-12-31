import { site } from "@/lib/site"

const LIVE = "https://felicienmukamba.vercel.app"

/** Address printed in the exports. A CV made on Félicien's computer must not show "localhost". */
export function portfolioUrl() {
  const url = typeof window === "undefined" ? site.url : window.location.origin
  return /^https?:\/\/(localhost|127\.|192\.168\.|10\.|\[)/.test(url) ? LIVE : url
}

export const portfolioHost = () => portfolioUrl().replace(/^https?:\/\//, "")
