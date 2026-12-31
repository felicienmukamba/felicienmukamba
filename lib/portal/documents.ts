import { STORAGE_KEYS, readStored, writeStored } from "./storage"

/**
 * Personal documents (diplomas, transcripts, certificates of service).
 * The originals are in `documents/`, published with the site at Félicien's request. The portal
 * copies them into this browser's IndexedDB, where files added by hand live too.
 */

export type DocumentCategory = "academic" | "service" | "training" | "identity" | "portfolio" | "other"

export const DOCUMENT_CATEGORIES: Record<DocumentCategory, { label: string; folder: string }> = {
  academic: { label: "Diplômes et relevés", folder: "03-Diplomes-et-releves" },
  service: { label: "Attestations de service", folder: "04-Attestations-de-service" },
  training: { label: "Certificats de formation", folder: "05-Certificats-de-formation" },
  identity: { label: "Pièces d'identité", folder: "06-Identite" },
  portfolio: { label: "Réalisations", folder: "07-Realisations" },
  other: { label: "Autres", folder: "08-Autres" },
}

export const CATEGORY_ORDER = Object.keys(DOCUMENT_CATEGORIES) as DocumentCategory[]

export type StoredDocument = {
  id: string
  title: string
  category: DocumentCategory
  fileName: string
  type: string
  size: number
  /** Ticked by default in a new application file. */
  byDefault: boolean
  order: number
  addedAt: number
  blob: Blob
}

type Known = Pick<StoredDocument, "title" | "category" | "byDefault">

/** Titles for the scans taken out of the CV, recognised by file name. */
const KNOWN: Record<string, Known> = {
  "01-attestation-scolarite-licence-l2-2025": { title: "Attestation de scolarité — Licence L2 (2024-2025)", category: "academic", byDefault: true },
  "02-releve-cotes-g3-2022-2023": { title: "Relevé de cotes — G3 (2022-2023)", category: "academic", byDefault: true },
  "03-releve-cotes-g2-2021-2022": { title: "Relevé de cotes — G2 (2021-2022)", category: "academic", byDefault: true },
  "04-releve-cotes-g1-2020-2021": { title: "Relevé de cotes — G1 (2020-2021)", category: "academic", byDefault: true },
  "05-diplome-etat-2020": { title: "Diplôme d'État (2020)", category: "academic", byDefault: true },
  "06-attestation-service-gevapom-2024-2025": { title: "Attestation de fin de service — GEVAPOM ASBL", category: "service", byDefault: true },
  "07-realisations-logicielles": { title: "Réalisations logicielles (captures)", category: "portfolio", byDefault: false },
  "08-carte-demandeur-emploi-onem": { title: "Carte de demandeur d'emploi — ONEM", category: "identity", byDefault: true },
  "09-projets-soside": { title: "Projets SOSIDE", category: "portfolio", byDefault: true },
}

const DB_NAME = "fm-portal"
const STORE = "documents"

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE, { keyPath: "id" })
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open()
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode)
      const request = action(tx.objectStore(STORE))
      tx.oncomplete = () => resolve(request.result)
      tx.onerror = () => reject(tx.error)
      tx.onabort = () => reject(tx.error)
    })
  } finally {
    db.close()
  }
}

export const saveDocument = (doc: StoredDocument) => run("readwrite", (s) => s.put(doc))
export const deleteDocument = (id: string) => run("readwrite", (s) => s.delete(id))

export function sortDocuments(docs: StoredDocument[]) {
  return [...docs].sort((a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category) || a.order - b.order || a.addedAt - b.addedAt)
}

function toDocument(blob: Blob, fileName: string, order: number): StoredDocument {
  const base = fileName.replace(/\.[^.]+$/, "")
  const known = KNOWN[base]
  return {
    // Known scans keep a fixed id: importing them twice replaces them instead of duplicating them.
    id: known ? base : crypto.randomUUID(),
    title: known?.title ?? base.replace(/[-_]+/g, " ").trim(),
    category: known?.category ?? "other",
    byDefault: known?.byDefault ?? false,
    fileName,
    type: blob.type,
    size: blob.size,
    order,
    addedAt: Date.now(),
    blob,
  }
}

export const ACCEPTED_TYPES = ["application/pdf", "image/jpeg", "image/png"]

export async function addFiles(files: File[]): Promise<{ added: number; refused: string[] }> {
  const existing = await run<StoredDocument[]>("readonly", (s) => s.getAll())
  let order = existing.reduce((max, d) => Math.max(max, d.order), 0)
  const refused: string[] = []
  for (const file of files) {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      refused.push(file.name)
      continue
    }
    await saveDocument(toDocument(file, file.name, ++order))
  }
  return { added: files.length - refused.length, refused }
}

let seeding: Promise<void> | null = null

/**
 * Copies the files of `documents/` into the browser. Each name is remembered once copied, so a new
 * file arrives on the next visit and a file deleted here does not come back.
 */
async function seed() {
  const stored = readStored<unknown>(STORAGE_KEYS.documentsSeeded)
  const done = new Set<string>(Array.isArray(stored) ? stored : [])
  const response = await fetch("/portal/prive/documents")
  if (!response.ok) return
  const names = (await response.json()) as string[]
  for (const [index, name] of names.entries()) {
    if (done.has(name)) continue
    const file = await fetch(`/portal/prive/documents/${encodeURIComponent(name.replace(/\.pdf$/, ""))}`)
    if (!file.ok) throw new Error(`Document inaccessible : ${name}`)
    await saveDocument(toDocument(await file.blob(), name, index + 1))
    done.add(name)
    writeStored(STORAGE_KEYS.documentsSeeded, [...done])
  }
}

export async function loadDocuments(): Promise<StoredDocument[]> {
  seeding ??= seed().catch((error) => {
    console.error(error)
    seeding = null
  })
  await seeding
  return sortDocuments(await run<StoredDocument[]>("readonly", (s) => s.getAll()))
}

export function formatSize(bytes: number) {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} Mo` : `${Math.max(1, Math.round(bytes / 1024))} Ko`
}
