"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { href: "/portal", label: "Tableau de bord" },
  { href: "/portal/candidatures", label: "Candidatures" },
  { href: "/portal/dossier", label: "Dossiers" },
  { href: "/portal/postes", label: "Postes visés" },
  { href: "/portal/lettre", label: "Lettres & Pitchs" },
  { href: "/portal/cv", label: "Studio CV" },
  { href: "/portal/documents", label: "Documents" },
  { href: "/portal/entreprises", label: "Entreprises" },
  { href: "/portal/references", label: "Références" },
  { href: "/portal/formations", label: "Formations" },
  { href: "/fr/lab", label: "Lab" },
]

export function PortalNav() {
  const pathname = usePathname()
  return (
    <nav aria-label="Portail" className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
      <ul className="flex items-center gap-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={cn(
                "block whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] transition-colors",
                pathname === l.href ? "bg-surface-2 text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
