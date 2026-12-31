"use client"

import { useEffect, useRef, useState } from "react"
import { Download, Eye, Trash2, Upload, X } from "lucide-react"
import { Button, Panel, Select, TextInput, Toggle } from "@/components/kit/controls"
import { useDocuments } from "@/components/portal/document-picker"
import { downloadBlob } from "@/lib/kit/download"
import { ACCEPTED_TYPES, CATEGORY_ORDER, DOCUMENT_CATEGORIES, addFiles, deleteDocument, formatSize, saveDocument, type DocumentCategory, type StoredDocument } from "@/lib/portal/documents"
import { cn } from "@/lib/utils"

const CATEGORY_OPTIONS = CATEGORY_ORDER.map((id) => ({ value: id, label: DOCUMENT_CATEGORIES[id].label }))

export function DocumentsManager() {
  const { documents, error, reload } = useDocuments()
  const [message, setMessage] = useState("")
  const [dragging, setDragging] = useState(false)
  const [preview, setPreview] = useState<{ doc: StoredDocument; url: string } | null>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => () => void (preview && URL.revokeObjectURL(preview.url)), [preview])

  async function add(files: File[]) {
    if (!files.length) return
    try {
      const { added, refused } = await addFiles(files)
      setMessage([added && `${added} document(s) ajouté(s).`, refused.length && `Refusé(s), format non pris en charge : ${refused.join(", ")}.`].filter(Boolean).join(" "))
    } catch (e) {
      console.error(e)
      setMessage("Le navigateur n'a pas pu enregistrer ces fichiers (espace insuffisant ou navigation privée).")
    }
    await reload()
  }

  async function update(doc: StoredDocument, patch: Partial<StoredDocument>) {
    await saveDocument({ ...doc, ...patch })
    await reload()
  }

  return (
    <div className="space-y-5">
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          void add([...e.dataTransfer.files])
        }}
        className={cn("flex flex-col items-center gap-3 rounded-2xl border border-dashed p-6 text-center transition-colors", dragging ? "border-accent bg-accent-soft" : "border-line-strong")}
      >
        <p className="text-[13px] text-muted-foreground">Glissez ici vos diplômes, relevés, attestations ou certificats (PDF, JPG, PNG).</p>
        <Button variant="primary" onClick={() => input.current?.click()}>
          <Upload className="size-4" aria-hidden /> Choisir des fichiers
        </Button>
        <input
          ref={input}
          type="file"
          multiple
          hidden
          accept={ACCEPTED_TYPES.join(",")}
          onChange={(e) => {
            void add([...(e.target.files ?? [])])
            e.target.value = ""
          }}
        />
        <p className="text-[11px] text-subtle-foreground">Les fichiers que vous ajoutez ici restent dans ce navigateur. Ceux de base viennent du dossier « documents » du site.</p>
      </div>

      <p role="status" className="text-[12.5px] text-muted-foreground empty:hidden">
        {error ? "Le stockage de ce navigateur n'est pas disponible." : message}
      </p>

      {!documents ? (
        <p className="text-[13px] text-muted-foreground">Chargement…</p>
      ) : (
        CATEGORY_ORDER.filter((c) => documents.some((d) => d.category === c)).map((category) => (
          <Panel key={category} title={DOCUMENT_CATEGORIES[category].label}>
            <ul className="space-y-3">
              {documents
                .filter((d) => d.category === category)
                .map((d) => (
                  <li key={d.id} className="grid items-center gap-2 border-b border-line pb-3 last:border-0 last:pb-0 md:grid-cols-[1fr_190px_auto_auto]">
                    <div className="min-w-0">
                      <TextInput
                        aria-label="Titre du document"
                        defaultValue={d.title}
                        onBlur={(e) => {
                          const title = e.target.value.trim()
                          if (title && title !== d.title) void update(d, { title })
                        }}
                      />
                      <p className="mt-1 truncate px-1 text-[11px] text-subtle-foreground">
                        {d.fileName} · {formatSize(d.size)}
                      </p>
                    </div>
                    <Select aria-label="Catégorie" value={d.category} onChange={(v) => void update(d, { category: v as DocumentCategory })} options={CATEGORY_OPTIONS} />
                    <span className="flex items-center gap-2 text-[11.5px] text-muted-foreground">
                      <Toggle size="sm" checked={d.byDefault} onChange={(v) => void update(d, { byDefault: v })} label={`Joindre d'office : ${d.title}`} /> Joint d'office
                    </span>
                    <div className="flex items-center gap-1">
                      <IconButton label="Voir" onClick={() => setPreview({ doc: d, url: URL.createObjectURL(d.blob) })}>
                        <Eye className="size-4" />
                      </IconButton>
                      <IconButton label="Télécharger" onClick={() => downloadBlob(d.blob, d.fileName)}>
                        <Download className="size-4" />
                      </IconButton>
                      <IconButton
                        label="Supprimer"
                        onClick={async () => {
                          if (!confirm(`Supprimer « ${d.title} » de ce navigateur ?`)) return
                          await deleteDocument(d.id)
                          await reload()
                        }}
                      >
                        <Trash2 className="size-4" />
                      </IconButton>
                    </div>
                  </li>
                ))}
            </ul>
          </Panel>
        ))
      )}

      {preview && (
        <div role="dialog" aria-modal="true" aria-label={preview.doc.title} className="fixed inset-0 z-50 flex flex-col bg-black/80 p-3 md:p-8" onKeyDown={(e) => e.key === "Escape" && setPreview(null)}>
          <div className="mb-2 flex items-center justify-between gap-3 text-white">
            <p className="truncate text-[13px] font-medium">{preview.doc.title}</p>
            <button type="button" autoFocus onClick={() => setPreview(null)} aria-label="Fermer" className="grid size-9 place-items-center rounded-full hover:bg-white/15">
              <X className="size-5" />
            </button>
          </div>
          {preview.doc.type.startsWith("image/") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview.url} alt={preview.doc.title} className="min-h-0 flex-1 object-contain" />
          ) : (
            <iframe src={preview.url} title={preview.doc.title} className="min-h-0 flex-1 rounded-xl bg-white" />
          )}
        </div>
      )}
    </div>
  )
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-surface-2 hover:text-foreground">
      {children}
    </button>
  )
}
