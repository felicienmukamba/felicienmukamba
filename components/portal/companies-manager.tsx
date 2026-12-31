"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { Download, FolderArchive, Globe, Mail, MapPin, Pencil, Phone, Plus, Search, Trash2, Upload, UserRound } from "lucide-react"
import { Button, CopyButton, Field, Panel, Segmented, TextArea, TextInput } from "@/components/kit/controls"
import { downloadText } from "@/lib/kit/download"
import { COMPANY_FIELDS, companyAddress, companyRecipient, findCompany, isCompanyList, loadCompanies, mergeCompanies, type Company } from "@/lib/portal/companies"
import { STORAGE_KEYS, readStored, writeStored } from "@/lib/portal/storage"
import { INITIAL_APPLICATIONS, type ApplicationEntry } from "@/lib/portal/tracker"

export function useCompanies() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let active = true
    void loadCompanies().then((list) => {
      if (!active) return
      setCompanies(list)
      setReady(true)
    })
    return () => {
      active = false
    }
  }, [])
  const save = useCallback((next: Company[]) => {
    setCompanies(next)
    if (!writeStored(STORAGE_KEYS.companies, next)) alert("Le navigateur n'a pas pu enregistrer les coordonnées.")
  }, [])
  /** Creates or replaces one sheet. */
  const upsert = useCallback(
    (company: Company) => save(companies.some((c) => c.id === company.id) ? companies.map((c) => (c.id === company.id ? company : c)) : [company, ...companies]),
    [companies, save],
  )
  return { companies, ready, save, upsert }
}

export function CompanyForm({ initial, onSave, onCancel }: { initial: Partial<Company>; onSave: (company: Company) => void; onCancel: () => void }) {
  const [form, setForm] = useState<Partial<Company>>({ sector: "ngo", country: "RD Congo", ...initial })
  const field = (key: (typeof COMPANY_FIELDS)[number] | "name", props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <TextInput {...props} value={form[key] ?? ""} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} />
  )

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault()
        const name = form.name?.trim()
        if (!name) return
        const company: Company = { id: form.id ?? `co-${crypto.randomUUID()}`, name, sector: form.sector ?? "ngo", updatedAt: Date.now() }
        for (const key of COMPANY_FIELDS) {
          const value = form[key]?.trim()
          if (value) company[key] = value
        }
        onSave(company)
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Nom de l'entreprise ou de l'ONG *">{field("name", { required: true, placeholder: "Ex. : AFEDEM asbl" })}</Field>
        <div>
          <span className="mb-1.5 block text-[12px] font-medium text-muted-foreground">Secteur</span>
          <Segmented
            label="Secteur"
            value={form.sector ?? "ngo"}
            onChange={(sector) => setForm((f) => ({ ...f, sector }))}
            options={[
              { value: "ngo", label: "ONG / institution" },
              { value: "tech", label: "Entreprise" },
            ]}
          />
        </div>
        <Field label="Adresse">{field("address", { placeholder: "Avenue, numéro, quartier" })}</Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Ville">{field("city")}</Field>
          <Field label="Pays">{field("country")}</Field>
        </div>
        <Field label="E-mail général">{field("email", { type: "email" })}</Field>
        <Field label="Téléphone">{field("phone", { type: "tel" })}</Field>
        <Field label="Site web">{field("website", { type: "url", placeholder: "https://…" })}</Field>
        <Field label="Lien pour postuler">{field("applyUrl", { type: "url", placeholder: "https://…" })}</Field>
        <Field label="Personne à contacter" hint="Elle devient le destinataire de la lettre.">
          {field("contactName")}
        </Field>
        <Field label="Fonction">{field("contactRole", { placeholder: "Ex. : Responsable RH" })}</Field>
        <Field label="E-mail du contact">{field("contactEmail", { type: "email" })}</Field>
        <Field label="Téléphone du contact">{field("contactPhone", { type: "tel" })}</Field>
      </div>
      <Field label="Consignes de dépôt">
        <TextArea rows={2} placeholder="Date limite, nombre de fichiers, taille maximale…" value={form.applyInstructions ?? ""} onChange={(e) => setForm((f) => ({ ...f, applyInstructions: e.target.value }))} />
      </Field>
      <Field label="Notes">
        <TextArea rows={2} value={form.notes ?? ""} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} />
      </Field>
      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Annuler</Button>
        <Button type="submit" variant="primary">
          Enregistrer
        </Button>
      </div>
    </form>
  )
}

export function CompanyDetails({ company }: { company: Company }) {
  const rows = [
    { Icon: MapPin, text: companyAddress(company).replace("\n", ", ") },
    { Icon: Mail, text: company.email, href: `mailto:${company.email}` },
    { Icon: Phone, text: company.phone },
    { Icon: Globe, text: company.website, href: company.website },
    { Icon: UserRound, text: [companyRecipient(company) || company.contactRole, company.contactEmail, company.contactPhone].filter(Boolean).join(" · ") },
  ].filter((r) => r.text)
  if (!rows.length) return <p className="text-[12px] text-subtle-foreground">Aucune coordonnée pour l'instant.</p>
  return (
    <ul className="space-y-1.5 text-[12.5px] text-muted-foreground">
      {rows.map(({ Icon, text, href }, i) => (
        <li key={i} className="flex items-start gap-2">
          <Icon className="mt-0.5 size-3.5 shrink-0" aria-hidden />
          {href && /^(https?:|mailto:)/i.test(href) ? (
            <a href={href} target="_blank" rel="noreferrer" className="min-w-0 break-words hover:text-foreground hover:underline">
              {text}
            </a>
          ) : (
            <span className="min-w-0 break-words">{text}</span>
          )}
        </li>
      ))}
    </ul>
  )
}

export function CompaniesManager({ initialName }: { initialName?: string }) {
  const { companies, ready, save, upsert } = useCompanies()
  const [editing, setEditing] = useState<Partial<Company> | null>(null)
  const [search, setSearch] = useState("")
  const [applications, setApplications] = useState<ApplicationEntry[]>([])
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => setApplications(readStored<ApplicationEntry[]>(STORAGE_KEYS.applications) ?? INITIAL_APPLICATIONS), [])

  // "/portal/entreprises?nom=…" opens that sheet, or a new one with the name filled in.
  useEffect(() => {
    if (ready && initialName) setEditing(findCompany(companies, initialName) ?? { name: initialName })
    // Only when the list has just been read, not after each edit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, initialName])

  const shown = useMemo(() => {
    const q = search.trim().toLowerCase()
    return companies.filter((c) => !q || Object.values(c).some((v) => typeof v === "string" && v.toLowerCase().includes(q)))
  }, [companies, search])
  const missing = [...new Set(applications.map((a) => a.company))].filter((name) => name && !findCompany(companies, name))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-52 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-subtle-foreground" aria-hidden />
          <TextInput aria-label="Rechercher" placeholder="Nom, ville, contact…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Button variant="primary" onClick={() => setEditing({})}>
          <Plus className="size-4" aria-hidden /> Nouvelle entreprise
        </Button>
        <Button onClick={() => downloadText(JSON.stringify(companies, null, 2), "entreprises.json", "application/json")} disabled={!companies.length}>
          <Download className="size-4" aria-hidden /> Exporter
        </Button>
        <Button onClick={() => input.current?.click()}>
          <Upload className="size-4" aria-hidden /> Importer
        </Button>
        <input
          ref={input}
          type="file"
          hidden
          accept="application/json,.json"
          onChange={async (e) => {
            const file = e.target.files?.[0]
            e.target.value = ""
            if (!file) return
            try {
              const list: unknown = JSON.parse(await file.text())
              if (!isCompanyList(list)) throw new Error("format")
              save(mergeCompanies(companies, list))
            } catch {
              alert("Ce fichier n'est pas une liste d'entreprises valide.")
            }
          }}
        />
      </div>

      {editing && (
        <Panel title={editing.id ? `Modifier : ${editing.name}` : "Nouvelle entreprise"}>
          <CompanyForm
            key={editing.id ?? editing.name ?? "new"}
            initial={editing}
            onCancel={() => setEditing(null)}
            onSave={(company) => {
              upsert(company)
              setEditing(null)
            }}
          />
        </Panel>
      )}

      {ready && missing.length > 0 && (
        <Panel title="Entreprises de votre suivi sans coordonnées">
          <div className="flex flex-wrap gap-2">
            {missing.map((name) => (
              <Button key={name} size="sm" onClick={() => setEditing({ name, sector: applications.find((a) => a.company === name)?.sector })}>
                <Plus className="size-3.5" aria-hidden /> {name}
              </Button>
            ))}
          </div>
        </Panel>
      )}

      {ready && !shown.length && <p className="text-[13px] text-muted-foreground">{search ? "Aucun résultat." : "Aucune entreprise enregistrée."}</p>}
      <ul className="grid gap-4 md:grid-cols-2">
        {shown.map((c) => {
          const linked = applications.filter((a) => findCompany([c], a.company))
          return (
            <li key={c.id} className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-[15px] font-semibold">{c.name}</h2>
                  <p className="text-[11.5px] text-subtle-foreground">{c.sector === "ngo" ? "ONG / institution" : "Entreprise"}</p>
                </div>
                <div className="flex">
                  <button type="button" aria-label={`Modifier ${c.name}`} onClick={() => setEditing(c)} className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-surface-2 hover:text-foreground">
                    <Pencil className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Supprimer ${c.name}`}
                    onClick={() => confirm(`Supprimer les coordonnées de « ${c.name} » ?`) && save(companies.filter((x) => x.id !== c.id))}
                    className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-surface-2 hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
              <CompanyDetails company={c} />
              {c.applyInstructions && <p className="rounded-lg bg-surface-2 p-2.5 text-[12px]">{c.applyInstructions}</p>}
              {c.notes && <p className="text-[12px] text-subtle-foreground">{c.notes}</p>}
              <div className="mt-auto flex flex-wrap gap-2 pt-1">
                <CopyButton label="Copier" copiedLabel="Copié" text={[c.name, companyRecipient(c), companyAddress(c), c.email, c.phone, c.website].filter(Boolean).join("\n")} />
                {linked.map((a) => (
                  <Link key={a.id} href={`/portal/dossier?candidature=${a.id}`} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line-strong px-3 text-[12px] font-medium hover:bg-surface-2">
                    <FolderArchive className="size-3.5" aria-hidden /> {a.roleTitle}
                  </Link>
                ))}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
