"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { DOCUMENT_CATEGORIES, formatSize, loadDocuments, type StoredDocument } from "@/lib/portal/documents"

export function useDocuments() {
  const [documents, setDocuments] = useState<StoredDocument[] | null>(null)
  const [error, setError] = useState(false)
  const reload = useCallback(async () => {
    try {
      setDocuments(await loadDocuments())
    } catch (e) {
      console.error(e)
      setDocuments([])
      setError(true)
    }
  }, [])
  useEffect(() => void reload(), [reload])
  return { documents, error, reload }
}

/** Ticks the documents to attach. `selected` is null until the user has changed the default choice. */
export function pickedDocuments(documents: StoredDocument[], selected: string[] | null | undefined) {
  return documents.filter((d) => (selected ? selected.includes(d.id) : d.byDefault))
}

export function DocumentPicker({ documents, selected, onChange }: { documents: StoredDocument[] | null; selected: string[] | null | undefined; onChange: (ids: string[]) => void }) {
  if (!documents) return <p className="text-[12px] text-muted-foreground">Chargement des documents…</p>
  if (!documents.length)
    return (
      <p className="text-[12px] text-muted-foreground">
        Aucun document dans ce navigateur.{" "}
        <Link href="/portal/documents" className="font-medium text-accent hover:underline">
          Ajouter mes diplômes et attestations
        </Link>
      </p>
    )
  const picked = pickedDocuments(documents, selected).map((d) => d.id)
  return (
    <ul className="space-y-1.5">
      {documents.map((d) => (
        <li key={d.id}>
          <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-line p-2.5 text-[12.5px] hover:bg-surface-2">
            <input
              type="checkbox"
              checked={picked.includes(d.id)}
              onChange={(e) => onChange(e.target.checked ? [...picked, d.id] : picked.filter((id) => id !== d.id))}
              className="mt-0.5 accent-[var(--accent)]"
            />
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{d.title}</span>
              <span className="block text-[11px] text-subtle-foreground">
                {DOCUMENT_CATEGORIES[d.category].label} · {formatSize(d.size)}
              </span>
            </span>
          </label>
        </li>
      ))}
    </ul>
  )
}
