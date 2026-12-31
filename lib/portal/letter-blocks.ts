export type LetterBlock = { kind: "name" | "line" | "subject" | "bullet" | "paragraph" | "gap"; text: string }

/** Turns the plain-text letter into typed blocks, so Word and PDF lay it out the same way. */
export function parseLetter(text: string): LetterBlock[] {
  const lines = text.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim().split("\n")
  const subject = lines.findIndex((l) => /^(objet|subject)\s*:/i.test(l))
  return lines.map((raw, i) => {
    const line = raw.trim()
    if (!line) return { kind: "gap", text: "" }
    if (i === 0) return { kind: "name", text: line }
    if (i === subject) return { kind: "subject", text: line }
    if (line.startsWith("•")) return { kind: "bullet", text: line.replace(/^•\s*/, "") }
    return { kind: i < subject ? "line" : "paragraph", text: line }
  })
}
