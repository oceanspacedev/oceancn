// Rewrites pages that were written for other shadcn components, so they work with ours: those on Radix (React), and those
// of Laravel's starter kit (Svelte). Vue needs nothing. Text in, text out. What is not recognized stays as it is, and the
// project's own type check points at it.

/** The position after the string, comment or { … } that starts here. Anything else is one character long. */
function skip(text, at, code) {
  const char = text[at]
  if (char === '{') {
    for (at++; at < text.length && text[at] !== '}'; ) at = skip(text, at, true)
    return at + 1
  }
  if (char === '"' || char === "'" || char === '`') {
    for (at++; at < text.length && text[at] !== char; ) {
      if (char === '`' && text.startsWith('${', at)) at = skip(text, at + 1, true)
      else at += code && text[at] === '\\' ? 2 : 1
    }
    return at + 1
  }
  const comment = code && [['/*', '*/'], ['//', '\n']].find(([start]) => text.startsWith(start, at))
  if (!comment) return at + 1
  const end = text.indexOf(comment[1], at)
  return end < 0 ? text.length : end + comment[1].length
}

/** The end of the tag that starts here, or 0 when it has none. */
function endOfTag(text, start) {
  let at = start + 1
  while (at < text.length && text[at] !== '>') at = skip(text, at)
  return at < text.length ? at + 1 : 0
}

function attributesOf(text) {
  const attributes = []
  for (let at = 0; at < text.length; ) {
    const start = at
    while (at < text.length && !/\s/.test(text[at])) at = skip(text, at)
    if (at > start) attributes.push(text.slice(start, at))
    else at++
  }
  return attributes
}

/** The element that starts here, with what is inside it. */
function elementAt(text, start) {
  const name = text.slice(start, start + 80).match(/^<([A-Za-z][\w.]*)/)?.[1]
  const open = name && endOfTag(text, start)
  if (!open) return
  const closed = text[open - 2] === '/'
  const element = { name, start, attributes: attributesOf(text.slice(start + 1 + name.length, open - (closed ? 2 : 1))), inner: '', from: open, end: open }
  if (closed) return element
  const tags = new RegExp(`<(/?)${name.replaceAll('.', '\\.')}(?=[\\s/>])`, 'g')
  tags.lastIndex = open
  for (let depth = 1, tag; (tag = tags.exec(text)); ) {
    if (!tag[1]) depth += text[endOfTag(text, tag.index) - 2] === '/' ? 0 : 1
    else if (!--depth) return { ...element, inner: text.slice(open, tag.index), end: text.indexOf('>', tag.index) + 1 }
  }
}

const elements = (text, name) => [...text.matchAll(new RegExp(`<${name}(?=[\\s/>])`, 'g'))].map(({ index }) => elementAt(text, index)).filter(Boolean)
const replace = (text, { start, end }, by) => text.slice(0, start) + by + text.slice(end)
const indentAt = (text, at) => text.slice(text.lastIndexOf('\n', at) + 1).match(/^[ \t]*/)[0]

const valueOf = (attributes, name) => {
  const value = attributes.find((attribute) => attribute.startsWith(`${name}=`))?.slice(name.length + 1)
  // Svelte allows class="a {b}", which is a template string in JavaScript.
  return value?.startsWith('{') ? value.slice(1, -1) : value?.includes('{') ? `\`${value.slice(1, -1).replaceAll('{', '${')}\`` : value
}

/** A tag on one line, or with a line for each attribute when that is too long. */
function writeTag(name, attributes, end, indent, unit) {
  const line = `<${[name, ...attributes].join(' ')}${end}`
  if (!line.includes('\n') && indent.length + line.length <= 80) return line
  return `<${name}\n${attributes.map((attribute) => `${indent}${unit}${attribute}\n`).join('')}${indent}${end.trim()}`
}

/** Changes the names a file imports from a module, if it imports from it at all. */
const editImport = (text, module, edit) =>
  text.replace(new RegExp(`import \\{([^}]*)\\} from (["'][^"']*${module}(?:/index\\.js)?["'])`), (_, names, from) => {
    const list = edit(names.split(',').map((name) => name.trim()).filter(Boolean))
    return `import {${names.includes('\n') ? `\n${list.map((name) => `${names.match(/\n([ \t]*)/)[1]}${name},\n`).join('')}` : ` ${list.join(', ')} `}} from ${from}`
  })
const adding = (name) => (names) => (names.includes(name) ? names : [...names, name])

/** Our Button is always a button. A link that should look like one takes its classes. */
function linkLikeButton(text, button, link, attributes, indent, unit, className) {
  const looks = ['variant', 'size'].flatMap((name) => (valueOf(button.attributes, name) ? [`${name}: ${valueOf(button.attributes, name)}`] : []))
  const classes = [button.attributes, attributes].map((list) => valueOf(list, className)).filter(Boolean)
  const variants = `buttonVariants(${looks.length ? `{ ${looks.join(', ')} }` : ''})`
  const own = (list) => list.filter((attribute) => !/^(asChild|variant=|size=)/.test(attribute) && !attribute.startsWith(`${className}=`))
  const all = [...own(button.attributes), ...own(attributes), `${className}={${classes.length ? `cn(${[variants, ...classes].join(', ')})` : variants}}`]
  const written = link.inner ? `${writeTag(link.name, all, '>', indent, unit)}${link.inner}</${link.name}>` : writeTag(link.name, all, ' />', indent, unit)
  const result = replace(text, button, written)
  const unused = !/<\/?Button[\s/>]/.test(result)
  return editImport(result, '/button', (names) => adding('buttonVariants')(unused ? names.filter((name) => name !== 'Button') : names))
}

/** Calls `edit` for every element with `asChild`, the innermost first. It returns the new text, or nothing to leave it. */
function eachAsChild(text, edit) {
  for (let at = text.length; (at = text.lastIndexOf('asChild', at - 1)) > 0; ) {
    let start = at
    do start = text.lastIndexOf('<', start - 1)
    while (start > 0 && !(/[A-Za-z]/.test(text[start + 1]) && endOfTag(text, start) > at))
    const parent = start < 0 ? undefined : elementAt(text, start)
    if (parent?.attributes.some((attribute) => /^asChild\b/.test(attribute))) text = edit(text, parent, indentAt(text, start)) ?? text
  }
  return text
}

/** The one element in this text, if there is nothing else. */
const onlyElement = (text) => {
  const element = elementAt(text.trim(), 0)
  return element?.end === text.trim().length ? element : undefined
}

function react(text) {
  text = eachAsChild(text, (all, parent, indent) => {
    const child = parent.attributes.includes('asChild') && onlyElement(parent.inner)
    if (!child) return
    // The child's own content moves up a level.
    const unit = parent.inner.match(/^\s*\n([ \t]*)/)?.[1].slice(indent.length) || '    '
    child.inner = child.inner.replaceAll(`\n${unit}`, '\n')
    if (parent.name === 'Button' && !/^button$/i.test(child.name)) return linkLikeButton(all, parent, child, child.attributes, indent, unit, 'className')
    const attributes = parent.attributes.filter((attribute) => attribute !== 'asChild')
    // Base UI has to know when a menu item is a real button, and when a trigger is not.
    if (/^(DropdownMenu|ContextMenu|Menubar)Item$/.test(parent.name) && (child.name === 'button' || child.attributes.includes('as="button"'))) attributes.push('nativeButton')
    if (/(Trigger|Close)$/.test(parent.name) && /^(a|Link)$/.test(child.name)) attributes.push('nativeButton={false}')
    const line = `render={<${[child.name, ...child.attributes].join(' ')} />}`
    const render = line.includes('\n') || indent.length + unit.length + line.length > 80
      ? `render={\n${indent}${unit}${unit}${writeTag(child.name, child.attributes, ' />', indent + unit + unit, unit)}\n${indent}${unit}}`
      : line
    const tag = writeTag(parent.name, [...attributes, render], child.inner ? '>' : ' />', indent, unit)
    return replace(all, parent, child.inner ? `${tag}${child.inner}</${parent.name}>` : tag)
  })
  text = text.replace(/(<TooltipProvider\b[^>]*\s)delayDuration=/g, '$1delay=')

  // A plain button in a form submits it. Ours only does when it says so, and nothing would warn about it.
  const forms = [...elements(text, 'Form'), ...elements(text, 'form')]
  const silent = elements(text, 'Button').filter(
    ({ start, attributes }) =>
      forms.some((form) => form.start < start && form.end > start) &&
      !attributes.some((attribute) => /^(type|render)=/.test(attribute)) &&
      !/render=\{\s*$/.test(text.slice(0, start)), // that one only gives its looks to a trigger
  )
  for (const { start } of silent.reverse()) text = replace(text, { start, end: start + '<Button'.length }, '<Button type="submit"')

  // Base UI stops with an error when a label is not in a group.
  for (const [menu, module] of [['DropdownMenu', '/dropdown-menu'], ['ContextMenu', '/context-menu'], ['Menubar', '/menubar'], ['Select', '/select']]) {
    for (let label; (label = elements(text, `${menu}Label`).find(({ start }) => ![`${menu}Group`, `${menu}RadioGroup`].some((group) => elements(text, group).some((range) => range.start < start && range.end > start)))); ) {
      const indent = indentAt(text, label.start)
      const unit = indent.startsWith('\t') ? '\t' : '    '
      const inside = text.slice(label.start, label.end).replaceAll('\n', `\n${unit}`)
      text = replace(text, label, `<${menu}Group>\n${indent}${unit}${inside}\n${indent}</${menu}Group>`)
      text = editImport(text, module, adding(`${menu}Group`))
    }
  }
  return text
}

function svelte(text) {
  text = eachAsChild(text, (all, parent, indent) => {
    const [, props, body] = parent.inner.trim().match(/^\{#snippet children\((\w+)\)\}([^]*)\{\/snippet\}$/) ?? []
    const child = body && parent.attributes.includes('asChild') && onlyElement(body)
    if (!child) return
    const unit = parent.inner.match(/^\s*\n([ \t]*)/)?.[1].slice(indent.length) || '    '
    // Handing on a few of the props by name is no longer enough. A handler of its own no longer gets theirs.
    const single = new RegExp(`=\\{${props}(\\.\\w+|\\[["'][\\w-]+["']\\])\\}$`)
    const attributes = child.attributes
      .filter((attribute) => attribute !== `{...${props}}` && !single.test(attribute))
      .map((attribute) => attribute.replaceAll(`(${props}.onClick)`, '()'))
    if (parent.name === 'Button') {
      child.inner = child.inner.replaceAll(`\n${unit}${unit}`, '\n')
      return linkLikeButton(all, parent, child, attributes, indent, unit, 'class')
    }
    const inside = indent + unit + unit
    const spread = [`{...${props}}`, ...attributes]
    const tag = child.inner ? `${writeTag(child.name, spread, '>', inside, unit)}${child.inner}</${child.name}>` : writeTag(child.name, spread, ' />', inside, unit)
    const open = writeTag(parent.name, parent.attributes.filter((attribute) => attribute !== 'asChild'), '>', indent, unit)
    const snippet = `{#snippet child({ props${props === 'props' ? '' : `: ${props}`} })}`
    return replace(all, parent, `${open}\n${indent}${unit}${snippet}\n${inside}${tag}\n${indent}${unit}{/snippet}\n${indent}</${parent.name}>`)
  })
  text = text
    .replace(/(<SidebarProvider\b[^>]*\s)defaultOpen=/g, '$1open=')
    .replace(/(<SidebarMenuButton\b[^>]*\s)tooltip=/g, '$1tooltipContent=')
    .replace(/<DropdownMenu class="[^"]*"/g, '<DropdownMenu')

  // It used to give stores.
  const [line, names = ''] = text.match(/const \{([^}]*)\} = useSidebar\(\)/) ?? []
  const stores = names.split(',').map((pair) => pair.split(':').map((name) => name.trim())).filter(([key, name = key]) => key && text.includes(`$${name}`))
  if (stores.length && !/\b(const|let) sidebar\b/.test(text)) {
    text = text.replace(line, 'const sidebar = useSidebar()')
    for (const [key, name = key] of stores) text = text.replace(new RegExp(`\\$${name}\\b`, 'g'), `sidebar.${key}`)
  }

  // A slot used to know its number, now it gets its cell.
  for (const input of elements(text, 'InputOTP').reverse()) {
    const inner = input.inner.replace(/\{#each \{ length: \d+ \} as \w+, (\w+) \(\1\)\}(\s*)<InputOTPSlot index=\{\1\} \/>/g, '{#each cells as cell (cell)}$2<InputOTPSlot {cell} />')
    if (inner === input.inner) continue
    const indent = indentAt(text, input.start)
    const unit = inner.match(/^\s*\n([ \t]*)/)?.[1].slice(indent.length) || '    '
    const snippet = `\n${indent}${unit}{#snippet children({ cells })}${inner.trimEnd().replaceAll('\n', `\n${unit}`)}\n${indent}${unit}{/snippet}\n${indent}`
    text = replace(text, { start: input.from, end: input.from + input.inner.length }, snippet)
  }
  return text
}

/** The page as it should be. `utils` is where the project keeps `cn`. */
export function adapt(id, text, utils = '@/lib/utils') {
  const result = { react, svelte }[id]?.(text) ?? text
  if (result === text || !/\bcn\(/.test(result) || /import \{[^}]*\bcn\b[^}]*\}/.test(result)) return result
  if (new RegExp(`from ["']${utils}["']`).test(result)) return editImport(result, utils, adding('cn'))
  return result.replace(/^([ \t]*)import /m, (line, indent) => `${indent}import { cn } from "${utils}";\n${line}`)
}

/** Whether a page still has something from the old components that would not work. */
export function isOld(id, text) {
  let old = false
  if (id !== 'vue') eachAsChild(text, () => void (old = true))
  return old
}
