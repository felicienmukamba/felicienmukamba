import { PDFDocument } from "pdf-lib"

const A4: [number, number] = [595.28, 841.89]
const MARGIN = 28

/** Joins PDFs, JPEGs and PNGs into one PDF, in the order given. Pictures get an A4 page each. */
export async function mergePdf(parts: { name: string; blob: Blob }[], meta: { title: string; author: string }): Promise<Blob> {
  const out = await PDFDocument.create()
  out.setTitle(meta.title)
  out.setAuthor(meta.author)
  for (const part of parts) {
    const bytes = await part.blob.arrayBuffer()
    try {
      if (part.blob.type === "image/jpeg" || part.blob.type === "image/png") {
        const image = part.blob.type === "image/png" ? await out.embedPng(bytes) : await out.embedJpg(bytes)
        const [w, h] = image.width > image.height ? [A4[1], A4[0]] : A4
        const scale = Math.min((w - 2 * MARGIN) / image.width, (h - 2 * MARGIN) / image.height)
        const size = { width: image.width * scale, height: image.height * scale }
        out.addPage([w, h]).drawImage(image, { x: (w - size.width) / 2, y: (h - size.height) / 2, ...size })
      } else {
        const source = await PDFDocument.load(bytes)
        for (const page of await out.copyPages(source, source.getPageIndices())) out.addPage(page)
      }
    } catch (error) {
      console.error(error)
      throw new Error(`« ${part.name} » ne peut pas être ajouté au PDF (fichier protégé ou abîmé).`)
    }
  }
  return new Blob([(await out.save()) as BlobPart], { type: "application/pdf" })
}
