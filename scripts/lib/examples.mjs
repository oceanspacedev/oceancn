// Turns one piece of markup into the same example for React, Vue and Svelte.
//
// Examples live in apps/docs/src/examples/<component>.md: a heading, an optional explanation and a code block each.
// The markup uses the names that the three frameworks share, plus a few of its own:
//
//   class, for, defaultValue, defaultChecked, defaultPressed, defaultOpen, multiple    renamed where a framework differs
//   value={40}                                                      a value that is not text
//   <TrashIcon />                                                   a Phosphor icon
//   <Button as="DialogTrigger" variant="ghost">Buka</Button>        a trigger that looks like a button

const TAG = /<(\/?)([A-Za-z][\w]*)((?:\s+[\w:-]+(?:=(?:"[^"]*"|\{[^{}]*\}))?)*)\s*(\/?)>/g
const ATTRIBUTE = /([\w:-]+)(?:=(?:"([^"]*)"|\{([^{}]*)\}))?/g
/** These take a list in Base UI, even when only one item can be chosen. */
const LISTS = ['Accordion', 'ToggleGroup']

const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase()
const isIcon = (name) => /\wIcon$/.test(name) && !/^(Attachment|Marker|Trace)/.test(name)
const attribute = ({ name, text, code }) => (code !== undefined ? `${name}={${code}}` : text === undefined ? name : `${name}="${text}"`)
const tag = (name, attributes, selfClosing) => `<${[name, ...attributes].join(' ')}${selfClosing ? ' />' : '>'}`
/** The three previews share one page, so each needs ids of its own. */
const unique = (attributes, framework) =>
  attributes.map((one) => (/^(id|for|aria-(labelledby|describedby))$/.test(one.name) ? { ...one, text: `${one.text}-${framework}` } : one))
const rename = (attributes, names) => attributes.map((one) => ({ ...one, name: names[one.name] ?? one.name }))

const targets = {
  react: {
    icon: (name) => name,
    iconImport: (names) => [`import { ${names.join(', ')} } from "@phosphor-icons/react"`],
    attributes: (attributes, element) =>
      rename(attributes, { class: 'className', for: 'htmlFor', readonly: 'readOnly' }).map((one) =>
        attribute(one.name === 'defaultValue' && one.text !== undefined && LISTS.includes(element) ? { name: one.name, code: `["${one.text}"]` } : one),
      ),
    trigger: (trigger, look, rest) => [tag(trigger, [...rest, `render={${tag('Button', look, true)}}`]), `</${trigger}>`],
    file: (imports, markup) =>
      `${imports.join('\n')}\n\nexport default function Contoh() {\n  return (\n${indent(markup, 4)}\n  )\n}\n`,
  },
  vue: {
    icon: (name) => `Ph${name.replace(/Icon$/, '')}`,
    iconImport: (names) => [`import { ${names.join(', ')} } from "@phosphor-icons/vue"`],
    attributes: (attributes, element) =>
      attributes.map((one) => {
        if (one.name === 'multiple' && LISTS.includes(element)) return 'type="multiple"'
        if (['defaultChecked', 'defaultPressed'].includes(one.name)) return ':default-value="true"'
        const name = one.name === 'value' && element === 'Progress' ? 'model-value' : kebab(one.name)
        return one.code === undefined ? attribute({ ...one, name }) : `:${name}="${one.code.replaceAll('"', "'")}"`
      }),
    trigger: (trigger, look, rest) => [tag(trigger, ['as-child']) + tag('Button', [...look, ...rest]), `</Button></${trigger}>`],
    file: (imports, markup) => `<script setup lang="ts">\n${imports.join('\n')}\n</script>\n\n<template>\n${indent(markup, 2)}\n</template>\n`,
  },
  svelte: {
    icon: (name) => name,
    iconImport: (names) => names.map((name) => `import ${name} from "phosphor-svelte/lib/${name}"`),
    attributes: (attributes, element) =>
      rename(attributes, { defaultValue: 'value', defaultChecked: 'checked', defaultPressed: 'pressed', defaultOpen: 'open' }).map((one) =>
        one.name === 'multiple' && LISTS.includes(element) ? 'type="multiple"' : attribute(one),
      ),
    trigger: (trigger, look, rest) => {
      const options = look.map((one) => one.replace(/^(\w+)="(.*)"$/, '$1: "$2"')).join(', ')
      return [tag(trigger, [`class={buttonVariants(${options && `{ ${options} }`})}`, ...rest]), `</${trigger}>`]
    },
    file: (imports, markup) => `<script lang="ts">\n${indent(imports.join('\n'), 2)}\n</script>\n\n${markup}\n`,
  },
}

const indent = (text, size) => text.replace(/^(?=.)/gm, ' '.repeat(size))

/** Splits an examples file into { id, title, text, markup }. */
export function parseExamples(source) {
  return source
    .split(/^## /m)
    .slice(1)
    .map((section) => {
      const match = /^(.+)\n([\s\S]*?)```html\n([\s\S]*?)\n```\s*$/.exec(section)
      if (!match) throw new Error(`"${section.split('\n')[0]}" needs one html code block, and nothing after it`)
      const [title, text, markup] = [match[1].trim(), match[2].trim().replace(/\s+/g, ' '), match[3]]
      return { id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), title, text, markup }
    })
}

/** Writes one example for one framework. `components` lists every component, to find where a part comes from. */
export function writeExample(markup, framework, components) {
  const target = targets[framework]
  const parts = new Map()
  const icons = new Set()
  const use = (name) => {
    const path = kebab(name === 'buttonVariants' ? 'Button' : name)
    const component = components.filter((known) => path === known || path.startsWith(`${known}-`)).sort((a, b) => b.length - a.length)[0]
    if (!component) throw new Error(`<${name}> is not part of a component`)
    parts.set(component, (parts.get(component) ?? new Set()).add(name))
  }

  const open = []
  const body = markup.replace(TAG, (_, closing, name, source, selfClosing) => {
    if (closing) {
      const expected = open.pop()
      if (expected?.name !== name) throw new Error(`</${name}> closes <${expected?.name}>`)
      return expected.close
    }
    const all = [...source.matchAll(ATTRIBUTE)].map(([, name, text, code]) => ({ name, text, code }))
    const as = all.find((one) => one.name === 'as')?.text
    const attributes = unique(all.filter((one) => one.name !== 'as'), framework)
    if (as) {
      const isLook = (one) => ['variant', 'size'].includes(one.name)
      use(as)
      use(framework === 'svelte' ? 'buttonVariants' : 'Button')
      const [start, end] = target.trigger(
        as,
        target.attributes(attributes.filter(isLook), 'Button'),
        target.attributes(attributes.filter((one) => !isLook(one)), 'Button'),
      )
      open.push({ name, close: end })
      return start
    }
    let written = name
    if (isIcon(name)) icons.add((written = target.icon(name)))
    else if (/^[A-Z]/.test(name)) use(name)
    if (!selfClosing) open.push({ name, close: `</${written}>` })
    return tag(written, target.attributes(attributes, name), Boolean(selfClosing))
  })
  if (open.length) throw new Error(`<${open.at(-1).name}> is not closed`)

  const imports = [...parts].sort(([a], [b]) => a.localeCompare(b)).map(([component, names]) => importLine([...names].sort(), `@oceanui/${framework}/${component}`))
  return target.file([...(icons.size ? target.iconImport([...icons].sort()) : []), ...imports], body)
}

/** One line, or one name per line when it would get long. */
export function importLine(names, from) {
  const line = `import { ${names.join(', ')} } from "${from}"`
  return line.length <= 90 ? line : `import {\n${names.map((name) => `  ${name},\n`).join('')}} from "${from}"`
}
