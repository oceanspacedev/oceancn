// Writes what AI tools read: a page per component and framework, the list of components in the skill, and llms.txt.
import { importLine } from './examples.mjs'

export const START = '<!-- komponen:mulai (diisi scripts/build.mjs) -->'
export const END = '<!-- komponen:selesai -->'

/** A demo or an example, as people would write it in their own project. */
export const asWritten = (source, framework) =>
  source
    .replace(/"@oceancn\/svelte\/hooks\/([\w-]+)"/g, '"@/hooks/$1.svelte.js"')
    .replace(/"@oceancn\/react\/hooks\/([\w-]+)"/g, '"@/hooks/$1"')
    .replace(/"@oceancn\/(?:react|vue|svelte)\/([\w-]+)"/g, '"@/components/ui/$1"')
    .replace(new RegExp(`((?:id|for|htmlFor|aria-labelledby|aria-describedby)="[\\w-]+)-${framework}"`, 'g'), '$1"') // the previews share one page
    .trim()

const LABELS = { react: 'React', vue: 'Vue', svelte: 'Svelte' }
const LANGUAGES = { react: 'tsx', vue: 'vue', svelte: 'svelte' }
const row = (cells) => `| ${cells.map((cell) => cell.replaceAll('|', '\\|')).join(' | ')} |`

/** Everything on a component's page of the site, for one framework and without the other two. */
export function componentGuide({ entry, framework, demo, examples, api, state, primitive, meanings }) {
  const code = (source) => `\`\`\`${LANGUAGES[framework]}\n${asWritten(source, framework)}\n\`\`\``
  const install = entry.install ?? [entry.slug]
  const props = api?.props ?? []
  const reference = [
    state && `- Keadaan awal: \`${state.start[framework]}\`\n- Baca dan ubah dari kode: \`${state.control[framework]}\``,
    props.length > 0 &&
      [
        row(['Bagian', 'Properti', 'Pilihan', 'Bawaan', 'Arti']),
        row(['---', '---', '---', '---', '---']),
        ...props.map((prop) => row([prop.part, `\`${prop.name}\``, `\`${prop.type}\``, prop.default ? `\`${prop.default}\`` : '', meanings[prop.name] ?? ''])),
      ].join('\n'),
    primitive && `Properti lain diteruskan ke ${primitive.name}: ${primitive.href}`,
  ].filter(Boolean)
  return `${[
    `# ${entry.name} (${LABELS[framework]})`,
    entry.description,
    install.length > 0 && `Pasang: \`npx -y oceancn@latest add ${install.join(' ')}\``,
    api?.parts.length > 0 && `\`\`\`ts\n${importLine(api.parts, `@/components/ui/${entry.slug}`)}\n\`\`\``,
    '## Contoh',
    code(demo),
    ...examples.flatMap(({ title, text, source }) => [`### ${title}`, text, code(source)]),
    ...(reference.length ? ['## Referensi', ...reference] : []),
  ]
    .filter(Boolean)
    .join('\n\n')}\n`
}

/** Puts the list of components into the skill, so it can never miss one. */
export function fillSkill(skill, groups) {
  const [start, end] = [skill.indexOf(START), skill.indexOf(END)]
  if (start < 0 || end < start) throw new Error('skills/oceancn/SKILL.md: the marks around the list of components are gone')
  const list = groups.map(({ title, items }) => `**${title}**\n\n${items.map(({ slug, description }) => `- \`${slug}\`: ${description}`).join('\n')}`).join('\n\n')
  return `${skill.slice(0, start)}${START}\n\n${list}\n\n${skill.slice(end)}`
}

/** For an AI that only got the address of the site. */
export function llms(skill, registryUrl) {
  const body = skill.replace(/^---\n[^]*?\n---\n+# .*\n/, '').replace(`${START}\n\n`, '').replace(`${END}\n\n`, '')
  return `# oceancn/ui

> 65 komponen shadcn bergaya Kumo untuk React, Vue dan Svelte. Kodenya disalin ke proyek dan bebas diubah.

Bisa menjalankan perintah? Mulai dengan \`npx -y oceancn@latest ai\` di folder proyek. Perintah itu menyimpan panduan di bawah ini ke dalam proyek.

Tidak bisa? Contoh dan API tiap komponen ada di \`${registryUrl}/<framework>/docs/<komponen>.md\`, misalnya ${registryUrl}/react/docs/button.md. Framework-nya \`react\`, \`vue\` atau \`svelte\`.
${body}`
}
