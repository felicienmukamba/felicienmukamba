import { OFFER_APPLICATIONS } from "./offers"
import { STORAGE_KEYS, readStored, writeStored } from "./storage"
import { INITIAL_APPLICATIONS, type ApplicationEntry } from "./tracker"

export const DEFAULT_APPLICATIONS: ApplicationEntry[] = [...OFFER_APPLICATIONS, ...INITIAL_APPLICATIONS]

/**
 * Reads the tracked applications and adds the offers this browser has not received yet. Each offer is
 * remembered once added: edits are kept and a deleted offer does not come back.
 */
export function loadApplications(): ApplicationEntry[] {
  const stored = readStored<unknown>(STORAGE_KEYS.applications)
  const list = Array.isArray(stored) ? (stored as ApplicationEntry[]) : INITIAL_APPLICATIONS
  const received = readStored<unknown>(STORAGE_KEYS.applicationsSeeded)
  const done = new Set<string>(Array.isArray(received) ? received : [])
  const fresh = OFFER_APPLICATIONS.filter((o) => !done.has(o.id) && !list.some((a) => a.id === o.id))
  const merged = [...fresh, ...list].map((a) => {
    // Entries saved before offers had structured details get them here.
    const offer = a.offer ?? DEFAULT_APPLICATIONS.find((d) => d.id === a.id)?.offer
    return offer ? { ...a, offer } : a
  })
  if (fresh.length && writeStored(STORAGE_KEYS.applications, merged)) {
    writeStored(STORAGE_KEYS.applicationsSeeded, [...done, ...fresh.map((o) => o.id)])
  }
  return merged
}
