import fs from "node:fs"
import path from "node:path"
import { useCases, type UseCase } from "@/content/use-cases"

/**
 * Build-time filter: a blueprint is published only when its footage exists in /public.
 * Drop a new image into public/demo/ and the blueprint appears on the next build.
 */
export function getPublishedUseCases(): UseCase[] {
  return useCases.filter((u) =>
    fs.existsSync(path.join(process.cwd(), "public", u.image.replace(/^\//, "")))
  )
}
