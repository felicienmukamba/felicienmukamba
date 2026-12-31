import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  HeadingLevel,
  ImageRun,
  LevelFormat,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlignTable,
  WidthType,
  type ParagraphChild,
} from "docx"
import { portfolioHost, portfolioUrl } from "@/lib/cv/portfolio-url"
import type { CvDoc, SectionId } from "@/lib/cv/types"
import type { ReferencePerson } from "@/lib/portal/directory"
import { parseLetter } from "@/lib/portal/letter-blocks"
import { site } from "@/lib/site"

/**
 * Word exports. One column, real headings and real lists on purpose:
 * the file stays easy to edit and recruitment software reads it correctly.
 */

const INK = "14131F"
const MUTED = "5F5C75"
const RULE = "D9D6E6"
const FONT = "Calibri"
const BULLETS = "bullets"
/** A4 with 2 cm margins, in twentieths of a point. */
const PAGE = { size: { width: 11906, height: 16838 }, margin: { top: 900, bottom: 850, left: 1134, right: 1134 } }
const TEXT_WIDTH = PAGE.size.width - PAGE.margin.left - PAGE.margin.right
const NO_BORDER = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }
const NO_BORDERS = { top: NO_BORDER, bottom: NO_BORDER, left: NO_BORDER, right: NO_BORDER, insideHorizontal: NO_BORDER, insideVertical: NO_BORDER }

type Block = Paragraph | Table

function build(children: Block[], meta: { title: string; lang: string; accent: string; size?: number }): Promise<Blob> {
  const doc = new Document({
    title: meta.title,
    creator: site.fullName,
    styles: {
      default: {
        document: {
          run: { font: FONT, size: meta.size ?? 21, color: "2E2C3D", language: { value: meta.lang === "en" ? "en-US" : "fr-FR" } },
          paragraph: { spacing: { line: 252 } },
        },
        title: { run: { font: FONT, size: 46, bold: true, color: INK }, paragraph: { spacing: { after: 40 } } },
        heading1: {
          run: { font: FONT, size: 22, bold: true, color: meta.accent, characterSpacing: 20 },
          paragraph: { spacing: { before: 210, after: 90 }, keepNext: true, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 3 } } },
        },
        heading2: { run: { font: FONT, size: 23, bold: true, color: INK }, paragraph: { spacing: { before: 90, after: 0 }, keepNext: true } },
      },
    },
    numbering: {
      config: [
        {
          reference: BULLETS,
          levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 340, hanging: 220 } } } }],
        },
      ],
    },
    sections: [{ properties: { page: PAGE }, children }],
  })
  return Packer.toBlob(doc)
}

const text = (value: string, options: { after?: number; bold?: boolean; color?: string; size?: number; keepNext?: boolean } = {}) =>
  new Paragraph({
    spacing: { after: options.after ?? 60 },
    keepNext: options.keepNext,
    children: [new TextRun({ text: value, bold: options.bold, color: options.color, size: options.size })],
  })

const labelled = (label: string, value: string, lang = "fr") =>
  new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: lang === "en" ? `${label}: ` : `${label} : `, bold: true, color: INK }), new TextRun(value)] })

const bullet = (value: string) => new Paragraph({ numbering: { reference: BULLETS, level: 0 }, spacing: { after: 40 }, children: [new TextRun(value)] })

/** Real capitals: Word's "all caps" effect drops French accents (COMPETENCES). */
const heading = (value: string) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(value.toLocaleUpperCase("fr"))] })
const subheading = (value: string) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(value)] })

function section(doc: CvDoc, id: SectionId): Block[] {
  switch (id) {
    case "summary":
      return doc.summary.trim() ? [text(doc.summary.trim())] : []
    case "experience":
      return doc.experience
        .filter((e) => e.visible)
        .flatMap((e) => {
          const bullets = e.bullets.filter((b) => b.visible && b.text.trim())
          return [
            subheading(e.role),
            text([e.company, e.period, e.location].filter(Boolean).join(" · "), { color: MUTED, size: 19, keepNext: bullets.length > 0 }),
            ...bullets.map((b) => bullet(b.text.trim())),
          ]
        })
    case "projects":
      return doc.projects
        .filter((p) => p.visible)
        .flatMap((p) => [
          subheading(p.title),
          ...(p.subtitle ? [text(p.subtitle, { color: MUTED, size: 19, keepNext: true, after: 30 })] : []),
          ...(p.text ? [text(p.text)] : []),
          ...(p.tech ? [text(p.tech, { color: MUTED, size: 18 })] : []),
        ])
    case "skills":
      return doc.skills.filter((s) => s.visible && s.items.trim()).map((s) => labelled(s.name, s.items, doc.lang))
    case "education":
      return doc.education.filter((e) => e.visible).flatMap((e) => [subheading(e.degree), text([e.school, e.period].filter(Boolean).join(" · "), { color: MUTED, size: 19 })])
    case "certifications":
      return doc.certifications
        .filter((c) => c.visible)
        .map((c) => new Paragraph({ numbering: { reference: BULLETS, level: 0 }, spacing: { after: 40 }, children: [new TextRun(c.name), new TextRun({ text: ` — ${c.meta}`, color: MUTED })] }))
    case "languages":
      return [
        text(
          doc.languages
            .filter((l) => l.visible)
            .map((l) => `${l.name} (${l.level})`)
            .join(" · "),
        ),
      ].filter(() => doc.languages.some((l) => l.visible))
    case "references": {
      const refs = doc.references.filter((r) => r.visible && r.name.trim())
      if (!refs.length) return [text(doc.referencesNote, { color: MUTED })]
      return refs.flatMap((r) => [
        subheading(r.name),
        ...(r.role ? [text(r.role, { after: 0, keepNext: Boolean(r.contact) })] : []),
        ...(r.contact ? [text(r.contact, { color: MUTED, size: 19 })] : []),
      ])
    }
  }
}

function contactLine(doc: CvDoc): Paragraph {
  const h = doc.header
  const link = (label: string, url: string) => new ExternalHyperlink({ link: url, children: [new TextRun({ text: label, color: MUTED, size: 19 })] })
  const plain = (value: string) => new TextRun({ text: value, color: MUTED, size: 19 })
  const items: ParagraphChild[] = [link(h.email, `mailto:${h.email}`)]
  if (h.showPhone && h.phone) items.push(plain(h.phone))
  if (h.location) items.push(plain(h.location))
  if (h.showLinks) items.push(link("github.com/felicienmukamba", site.social.github), link("linkedin.com/in/felicien-mukamba", site.social.linkedin))
  if (h.showWebsite) items.push(link(portfolioHost(), `${portfolioUrl()}/${doc.lang}`))
  return new Paragraph({ spacing: { after: 60 }, children: items.flatMap((item, i) => (i ? [plain("  |  "), item] : [item])) })
}

async function photo(): Promise<ArrayBuffer | null> {
  try {
    const response = await fetch(site.avatar)
    return response.ok ? await response.arrayBuffer() : null
  } catch {
    return null
  }
}

export async function cvToDocx(doc: CvDoc): Promise<Blob> {
  const accent = doc.accent.replace("#", "").toUpperCase()
  const identity = [
    new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(doc.header.name)] }),
    text(doc.header.headline, { color: accent, size: 24, after: 90 }),
    contactLine(doc),
  ]
  const picture = doc.showPhoto ? await photo() : null
  const photoWidth = 1500
  const header: Block[] = picture
    ? [
        new Table({
          width: { size: TEXT_WIDTH, type: WidthType.DXA },
          margins: { left: 0, right: 0, top: 0, bottom: 0 },
          columnWidths: [TEXT_WIDTH - photoWidth, photoWidth],
          borders: NO_BORDERS,
          rows: [
            new TableRow({
              children: [
                new TableCell({ width: { size: TEXT_WIDTH - photoWidth, type: WidthType.DXA }, borders: NO_BORDERS, children: identity }),
                new TableCell({
                  width: { size: photoWidth, type: WidthType.DXA },
                  borders: NO_BORDERS,
                  verticalAlign: VerticalAlignTable.CENTER,
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.RIGHT,
                      children: [new ImageRun({ type: "jpg", data: picture, transformation: { width: 88, height: 88 }, altText: { name: "Photo", title: "Photo", description: doc.header.name } })],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ]
    : identity

  const body = doc.sections
    .filter((s) => s.visible)
    .flatMap((s) => {
      const content = section(doc, s.id)
      return content.length ? [heading(doc.labels[s.id]), ...content] : []
    })
  return build([...header, ...body], { title: `${doc.header.name} — CV`, lang: doc.lang, accent, size: doc.density === "compact" ? 20 : 21 })
}

export function letterToDocx(letter: string, lang: "fr" | "en"): Promise<Blob> {
  const children = parseLetter(letter).map((block) => {
    switch (block.kind) {
      case "name":
        return text(block.text, { bold: true, size: 28, color: INK, after: 20 })
      case "gap":
        return new Paragraph({ spacing: { after: 0, line: 160 }, children: [] })
      case "subject":
        return text(block.text, { bold: true, color: INK })
      case "bullet":
        return bullet(block.text)
      case "line":
        return text(block.text, { after: 0 })
      case "paragraph":
        return text(block.text)
    }
  })
  return build(children, { title: lang === "en" ? "Cover letter" : "Lettre de motivation", lang, accent: INK, size: 21 })
}

export function referencesToDocx(refs: ReferencePerson[], lang: "fr" | "en"): Promise<Blob> {
  const title = lang === "en" ? "Professional references" : "Références professionnelles"
  return build(
    [
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(title)] }),
      text(site.fullName, { color: MUTED, after: 200 }),
      ...refs.flatMap((r) => [subheading(r.name), text(`${r.role}, ${r.organization}`, { after: 0, keepNext: true }), ...(lang === "fr" ? [text(`Lien professionnel : ${r.relationship}`, { after: 0, keepNext: true })] : []), text(r.cvContact, { color: MUTED, after: 160 })]),
    ],
    { title, lang, accent: INK, size: 22 },
  )
}

/** Félicien's own memo about an application: never part of what is sent. */
export function memoToDocx(title: string, groups: { title: string; rows: [string, string | undefined][] }[]): Promise<Blob> {
  return build(
    [
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun({ text: title, size: 36 })] }),
      text("Document de travail personnel : ne pas joindre à la candidature.", { color: "B42318", after: 120 }),
      ...groups.flatMap((g) => {
        const rows = g.rows.filter((row): row is [string, string] => Boolean(row[1]?.trim()))
        return rows.length ? [heading(g.title), ...rows.map(([label, value]) => labelled(label, value.replace(/\s*\n\s*/g, ", ")))] : []
      }),
    ],
    { title, lang: "fr", accent: INK },
  )
}
