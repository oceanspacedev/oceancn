import registry from "../generated/registry.json"

export const frameworks = [
  { id: "react", label: "React", cli: "shadcn@latest", init: "init -b base", lang: "tsx", extension: "tsx" },
  { id: "vue", label: "Vue", cli: "shadcn-vue@latest", init: "init", lang: "vue", extension: "vue" },
  { id: "svelte", label: "Svelte", cli: "shadcn-svelte@latest", init: "init", lang: "svelte", extension: "svelte" },
] as const

export type Framework = (typeof frameworks)[number]

export const addCommand = (framework: Framework, name: string) =>
  `npx ${framework.cli} add ${registry.registryUrl}/${framework.id}/${name}.json`

const sources = import.meta.glob<string>("../demos/*", { query: "?raw", import: "default", eager: true })

/** Demo source with the import paths people see in their own project. */
export function demoSource(framework: Framework, slug: string) {
  const source = sources[`../demos/${slug}.${framework.extension}`]
  return source
    .replace(/"@oceanui\/svelte\/([\w-]+)"/g, '"$lib/components/ui/$1/index.js"')
    .replace(/"@oceanui\/(?:react|vue)\/([\w-]+)"/g, '"@/components/ui/$1"')
    .trim()
}

export { registry }
