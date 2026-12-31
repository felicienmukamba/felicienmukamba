import { ExternalLink, Mail, TriangleAlert } from "lucide-react"
import { CopyButton } from "@/components/kit/controls"
import { site } from "@/lib/site"
import { deadlineState, formatDeadline, type ApplicationEntry, type OfferInfo } from "@/lib/portal/tracker"
import { cn } from "@/lib/utils"

export function DeadlineBadge({ deadline }: { deadline: string }) {
  const state = deadlineState(deadline)
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[10.5px] font-semibold",
        state.over ? "border-line bg-surface-2 text-subtle-foreground" : state.urgent ? "border-rose-500/30 bg-rose-500/10 text-rose-400" : "border-amber-500/30 bg-amber-500/10 text-amber-400",
      )}
    >
      {state.label}
    </span>
  )
}

function emailBody(app: ApplicationEntry, offer: OfferInfo) {
  return `Madame, Monsieur,

Veuillez trouver ci-joint, en un seul fichier PDF, ma candidature au poste de ${app.roleTitle}${offer.reference ? ` (réf. ${offer.reference})` : ""}.

Le dossier contient ma lettre de motivation, mon CV, mes trois références professionnelles et les copies de mes documents.

Je reste à votre disposition pour tout complément ou pour un entretien.

Cordialement,

${site.fullName}`
}

/** Everything the notice asks for, and the button that leads to the right place to apply. */
export function OfferDetails({ application }: { application: ApplicationEntry }) {
  const { offer, offerUrl } = application
  if (!offer) return null
  const body = emailBody(application, offer)
  const link = "inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-[12.5px] font-medium hover:bg-surface-2"
  return (
    <div className="space-y-4 text-[12.5px]">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <DeadlineBadge deadline={offer.deadline} />
        <span className="font-semibold">Date limite : {formatDeadline(offer.deadline)}</span>
        {offer.deadlineNote && <span className="text-muted-foreground">{offer.deadlineNote}</span>}
      </div>
      {(offer.reference || offer.contract) && (
        <p className="text-muted-foreground">{[offer.reference && `Référence ${offer.reference}`, offer.contract].filter(Boolean).join(" · ")}</p>
      )}

      <div>
        <h3 className="font-semibold">Comment postuler</h3>
        <ol className="mt-1.5 list-decimal space-y-1 pl-5">
          {offer.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        {offer.subject && (
          <p className="mt-2.5 flex flex-wrap items-center gap-2 rounded-lg bg-surface-2 p-2.5">
            <span className="min-w-0 flex-1 break-words">
              Objet de l'e-mail : <strong>{offer.subject}</strong>
            </span>
            <CopyButton text={offer.subject} label="Copier l'objet" copiedLabel="Copié" />
          </p>
        )}
        <div className="mt-2.5 flex flex-wrap gap-2">
          {offer.email && (
            <>
              <a className={link} href={`mailto:${offer.email}?subject=${encodeURIComponent(offer.subject ?? "")}&body=${encodeURIComponent(body)}`}>
                <Mail className="size-3.5" aria-hidden /> Préparer l'e-mail
              </a>
              <CopyButton text={offer.email} label="Copier l'adresse" copiedLabel="Copié" />
              <CopyButton text={body} label="Copier le message" copiedLabel="Copié" />
            </>
          )}
          {offer.applyUrl && (
            <a className={link} href={offer.applyUrl} target="_blank" rel="noreferrer">
              <ExternalLink className="size-3.5" aria-hidden /> Ouvrir le formulaire
            </a>
          )}
          {offerUrl && offerUrl !== offer.applyUrl && (
            <a className={link} href={offerUrl} target="_blank" rel="noreferrer">
              <ExternalLink className="size-3.5" aria-hidden /> Lire l'annonce
            </a>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <List title="Documents demandés" items={offer.documents} />
        <List title="Profil demandé" items={offer.requirements} />
      </div>
      {offer.watch?.map((w) => (
        <p key={w} className="flex items-start gap-2 text-muted-foreground">
          <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-amber-400" aria-hidden /> {w}
        </p>
      ))}
      {offer.verifiedOn && <p className="text-[11px] text-subtle-foreground">Annonce lue le {formatDeadline(offer.verifiedOn)}. Vérifiez qu'elle est toujours ouverte avant d'envoyer.</p>}
    </div>
  )
}

function List({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-muted-foreground">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
