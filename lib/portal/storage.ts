"use client"

import { useCallback, useEffect, useState } from "react"

/** Everything typed in the portal stays in this browser, under these keys. */
export const STORAGE_KEYS = {
  applications: "fm-portal:applications",
  applicationsSeeded: "fm-portal:applications-seeded",
  companies: "fm-portal:companies",
  companiesSeeded: "fm-portal:companies-seeded",
  companiesFromOffers: "fm-portal:companies-from-offers",
  documentsSeeded: "fm-portal:documents-seeded",
  dossiers: "fm-portal:dossiers",
  annexes: "fm-cv-studio:annexes",
  cvDraft: "fm-cv-studio:draft",
  cvVersions: "fm-cv-studio:versions",
} as const

export function readStored<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

/** Returns false when the browser refused the write (full or blocked storage). */
export function writeStored(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

/** localStorage-backed state. `ready` is false until the stored value has been read. */
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const stored = readStored<T>(key)
    if (stored !== null) setValue(stored)
    setReady(true)
  }, [key])

  const save = useCallback(
    (next: T) => {
      setValue(next)
      return writeStored(key, next)
    },
    [key],
  )

  return { value, save, ready }
}
