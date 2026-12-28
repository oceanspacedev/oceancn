import type { Entry } from "../data/components"
import registry from "../generated/registry.json"

export const frameworks = [
  { id: "react", label: "React", lang: "tsx", extension: "tsx" },
  { id: "vue", label: "Vue", lang: "vue", extension: "vue" },
  { id: "svelte", label: "Svelte", lang: "svelte", extension: "svelte" },
] as const

export type Framework = (typeof frameworks)[number]

/** The same command for every framework: it finds out which one the project uses. */
export const addCommand = (...names: string[]) =>
  `curl -fsSL https://raw.githubusercontent.com/oceanspacedev/oceanui/main/cli/oceanui.mjs | node - add ${names.join(" ")}`

export const installOf = (entry: Entry) => entry.install ?? [entry.slug]

/** The frameworks that have an entry. The first one also stands in for those that lack it. */
export function availability(entry: Entry) {
  const has = ({ id }: Framework) => installOf(entry).every((name) => name in registry.frameworks[id])
  const available = frameworks.filter(has)
  const missing = frameworks.filter((framework) => !has(framework))
  const shownFor = (framework: Framework) =>
    [framework, ...(framework === available[0] ? missing : [])].map(({ id }) => id).join(" ")
  return { available, missing, shownFor }
}

const sources = import.meta.glob<string>("../demos/*", { query: "?raw", import: "default", eager: true })

/** Demo source with the import paths people see in their own project. */
export function demoSource(framework: Framework, slug: string) {
  const source = sources[`../demos/${slug}.${framework.extension}`]
  return source
    .replace(/"@oceanui\/svelte\/hooks\/([\w-]+)"/g, '"#lib/hooks/$1.svelte.js"')
    .replace(/"@oceanui\/react\/hooks\/([\w-]+)"/g, '"@/hooks/$1"')
    .replace(/"@oceanui\/svelte\/([\w-]+)"/g, '"#lib/components/ui/$1/index.js"')
    .replace(/"@oceanui\/(?:react|vue)\/([\w-]+)"/g, '"@/components/ui/$1"')
    .trim()
}

export { registry }
