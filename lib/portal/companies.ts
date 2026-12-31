import { slugify } from "@/lib/kit/download"
import { OFFER_COMPANIES } from "./offers"
import { STORAGE_KEYS, readStored, writeStored } from "./storage"

/** Contact sheet of a company or NGO. Stored in the browser only, never in the repository. */
export type Company = {
  id: string
  name: string
  sector: "tech" | "ngo"
  address?: string
  city?: string
  country?: string
  website?: string
  email?: string
  phone?: string
  contactName?: string
  contactRole?: string
  contactEmail?: string
  contactPhone?: string
  /** Where and how to apply: form link, deadline, required files… */
  applyUrl?: string
  applyInstructions?: string
  notes?: string
  updatedAt?: number
}

export const COMPANY_FIELDS = [
  "address",
  "city",
  "country",
  "website",
  "email",
  "phone",
  "contactName",
  "contactRole",
  "contactEmail",
  "contactPhone",
  "applyUrl",
  "applyInstructions",
  "notes",
] as const

export function findCompany(companies: Company[], name: string): Company | undefined {
  const wanted = slugify(name)
  return name.trim() ? companies.find((c) => slugify(c.name) === wanted) : undefined
}

/** Postal lines for a letter: street, city, country. */
export function companyAddress(company?: Company): string {
  if (!company) return ""
  return [company.address, [company.city, company.country].filter(Boolean).join(", ")].filter(Boolean).join("\n")
}

export function companyRecipient(company?: Company): string {
  if (!company?.contactName) return ""
  return [company.contactName, company.contactRole].filter(Boolean).join(", ")
}

export function isCompanyList(value: unknown): value is Company[] {
  return Array.isArray(value) && value.every((c) => c && typeof c === "object" && typeof c.id === "string" && typeof c.name === "string")
}

/** Adds incoming sheets, replacing the ones with the same id or name. */
export function mergeCompanies(current: Company[], incoming: Company[]): Company[] {
  const names = new Set(incoming.map((c) => slugify(c.name)))
  const ids = new Set(incoming.map((c) => c.id))
  return [...incoming, ...current.filter((c) => !ids.has(c.id) && !names.has(slugify(c.name)))]
}

/** The address book, with the organisations of the open offers. */
export async function loadCompanies(): Promise<Company[]> {
  return addOfferCompanies(await loadAddressBook())
}

/** Each organisation is added once: a sheet typed by hand wins, and a deleted one does not come back. */
function addOfferCompanies(companies: Company[]): Company[] {
  const received = readStored<unknown>(STORAGE_KEYS.companiesFromOffers)
  const done = new Set<string>(Array.isArray(received) ? received : [])
  const waiting = OFFER_COMPANIES.filter((c) => !done.has(c.id))
  if (!waiting.length) return companies
  const merged = [...companies, ...waiting.filter((c) => !findCompany(companies, c.name))]
  if (writeStored(STORAGE_KEYS.companies, merged)) writeStored(STORAGE_KEYS.companiesFromOffers, [...done, ...waiting.map((c) => c.id)])
  return merged
}

/** Fills the address book once from `private/companies.json` when the server has that file. */
async function loadAddressBook(): Promise<Company[]> {
  const stored = readStored<Company[]>(STORAGE_KEYS.companies)
  if (readStored<boolean>(STORAGE_KEYS.companiesSeeded)) return stored ?? []
  try {
    const response = await fetch("/portal/prive/companies")
    if (!response.ok) return stored ?? []
    const seed: unknown = await response.json()
    if (!isCompanyList(seed)) return stored ?? []
    // What was typed by hand wins over the seed.
    const merged = mergeCompanies(seed, stored ?? [])
    if (writeStored(STORAGE_KEYS.companies, merged)) writeStored(STORAGE_KEYS.companiesSeeded, true)
    return merged
  } catch {
    return stored ?? []
  }
}
