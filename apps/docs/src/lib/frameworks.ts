import type { Entry } from "../data/components"
import { asWritten } from "../../../../scripts/lib/guide.mjs"

export const frameworks = [
  { id: "react", label: "React", lang: "tsx", extension: "tsx" },
  { id: "vue", label: "Vue", lang: "vue", extension: "vue" },
  { id: "svelte", label: "Svelte", lang: "svelte", extension: "svelte" },
] as const

export type Framework = (typeof frameworks)[number]

export const repository = "https://github.com/oceanspacedev/oceancn"

/** A path on this site, also when it is served from a folder. */
export const link = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`

/** What runs the `oceancn` package from npm. The rest of the command is the same everywhere: it finds out which framework the project uses. */
export const managers = [
  { id: "npm", run: "npx" },
  { id: "pnpm", run: "pnpm dlx" },
  { id: "yarn", run: "yarn dlx" },
  { id: "bun", run: "bunx" },
] as const

/** For people who let an AI do the work. The command teaches it the rest. */
export const prompt = "Pakai oceancn/ui untuk semua tampilan di proyek ini. Jalankan `npx -y oceancn@latest ai` lalu ikuti panduannya."
export const promptFor = (entry: Entry) => `Pakai ${entry.name} dari oceancn/ui di proyek ini. Lihat caranya dengan \`npx -y oceancn@latest docs ${entry.slug}\`.`

export const installOf = (entry: Entry) => entry.install ?? [entry.slug]

/** Where a component's code lives on GitHub. */
export const sourceOf = (framework: Framework, slug: string) =>
  `${repository}/tree/main/packages/${framework.id}/src/ui/${slug}${framework.id === "react" ? ".tsx" : ""}`

const sources = {
  ...import.meta.glob<string>("../demos/*", { query: "?raw", import: "default", eager: true }),
  ...import.meta.glob<string>("../generated/examples/*", { query: "?raw", import: "default", eager: true }),
}

/** The code of a demo or an example, as people would write it in their own project. */
export function codeOf(framework: Framework, id: string) {
  const source = sources[`../demos/${id}.${framework.extension}`] ?? sources[`../generated/examples/${id}.${framework.extension}`]
  return asWritten(source, framework.id)
}
