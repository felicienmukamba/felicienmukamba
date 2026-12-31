import { readFile, readdir } from "node:fs/promises"
import path from "node:path"
import { getSession } from "@/lib/portal/auth"

/**
 * Serves the portal's files to the signed-in owner: `documents/` (in the repository, shipped with the
 * site) and `private/companies.json` (ignored by git, so it only exists on Félicien's computer:
 * elsewhere this answers 404 and the address book starts empty).
 */
export const dynamic = "force-dynamic"

const root = () => path.join(/* turbopackIgnore: true */ process.cwd())
const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff" }
const notFound = () => new Response(null, { status: 404, headers })

export async function GET(_request: Request, { params }: { params: Promise<{ file: string[] }> }) {
  if (!(await getSession())) return new Response(null, { status: 401, headers })
  const [kind, name, ...rest] = (await params).file
  if (rest.length) return notFound()

  try {
    if (kind === "companies" && !name) {
      return new Response(await readFile(path.join(root(), "private", "companies.json"), "utf8"), { headers: { ...headers, "Content-Type": "application/json; charset=utf-8" } })
    }
    if (kind === "documents") {
      const names = (await readdir(path.join(root(), "documents"))).filter((n) => n.endsWith(".pdf")).sort()
      if (!name) return Response.json(names, { headers })
      // Only names that are really in the folder: no path from the request ever reaches the disk.
      const match = names.find((n) => n === `${name}.pdf`)
      if (!match) return notFound()
      return new Response(new Uint8Array(await readFile(path.join(root(), "documents", match))), { headers: { ...headers, "Content-Type": "application/pdf" } })
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error
  }
  return notFound()
}
