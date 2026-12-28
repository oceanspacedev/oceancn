import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { test } from 'node:test'
import { exportsOf, propsOf } from './lib/api.mjs'
import { parseExamples, writeExample } from './lib/examples.mjs'

const root = path.resolve(import.meta.dirname, '..')
const components = ['accordion', 'button', 'button-group', 'dialog', 'input-otp', 'progress', 'switch']
/** The markup part of an example, without imports and wrapper. */
const written = (markup) =>
  Object.fromEntries(['react', 'vue', 'svelte'].map((framework) => {
    const file = writeExample(markup, framework, components)
    const body = { react: /return \(\n([\s\S]*)\n  \)/, vue: /<template>\n([\s\S]*)\n<\/template>/, svelte: /<\/script>\n\n([\s\S]*)\n$/ }[framework]
    return [framework, body.exec(file)[1].replace(/^\s+/gm, '')]
  }))

test('renames attributes to what each framework calls them', () => {
  assert.deepEqual(written('<Switch class="mt-2" defaultChecked />'), {
    react: '<Switch className="mt-2" defaultChecked />',
    vue: '<Switch class="mt-2" :default-value="true" />',
    svelte: '<Switch class="mt-2" checked />',
  })
  assert.deepEqual(written('<Progress value={40} />'), {
    react: '<Progress value={40} />',
    vue: '<Progress :model-value="40" />',
    svelte: '<Progress value={40} />',
  })
  assert.deepEqual(written('<Accordion multiple defaultValue="a"></Accordion>'), {
    react: '<Accordion multiple defaultValue={["a"]}></Accordion>',
    vue: '<Accordion type="multiple" default-value="a"></Accordion>',
    svelte: '<Accordion type="multiple" value="a"></Accordion>',
  })
})

test('a button can be the trigger of something else', () => {
  assert.deepEqual(written('<Button as="DialogTrigger" variant="ghost" aria-label="Buka">Buka</Button>'), {
    react: '<DialogTrigger aria-label="Buka" render={<Button variant="ghost" />}>Buka</DialogTrigger>',
    vue: '<DialogTrigger as-child><Button variant="ghost" aria-label="Buka">Buka</Button></DialogTrigger>',
    svelte: '<DialogTrigger class={buttonVariants({ variant: "ghost" })} aria-label="Buka">Buka</DialogTrigger>',
  })
})

test('imports parts from their own component, and icons from the icon library', () => {
  const file = writeExample('<ButtonGroup><Button><PlusIcon /></Button><InputOTP /></ButtonGroup>', 'vue', components)
  assert.match(file, /import \{ PhPlus \} from "@phosphor-icons\/vue"/)
  assert.match(file, /import \{ Button \} from "@oceancn\/vue\/button"\n/)
  assert.match(file, /import \{ ButtonGroup \} from "@oceancn\/vue\/button-group"/)
  assert.match(file, /import \{ InputOTP \} from "@oceancn\/vue\/input-otp"/)
})

test('refuses markup that cannot work', () => {
  assert.throws(() => writeExample('<Unknown />', 'react', components), /<Unknown> is not part of a component/)
  assert.throws(() => writeExample('<Dialog><Button></Dialog></Button>', 'react', components), /<\/Dialog> closes <Button>/)
  assert.throws(() => writeExample('<Dialog>', 'react', components), /<Dialog> is not closed/)
  assert.throws(() => parseExamples('## Tanpa kode\n\nTeks saja.\n'), /"Tanpa kode" needs one html code block/)
})

test('ids are used once per page', async () => {
  const folder = path.join(root, 'apps/docs/src/examples')
  for (const file of await readdir(folder)) {
    const ids = [...(await readFile(path.join(folder, file), 'utf8')).matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])
    assert.deepEqual(ids, [...new Set(ids)], file)
  }
})

test('reads parts, variants and defaults from a component', () => {
  const source = `
    const cardVariants = cva("p-4", { variants: { variant: { default: "", muted: "" } }, defaultVariants: { variant: "default" } })
    function Card({ variant, side = "left", closable = true, ...props }: Props & VariantProps<typeof cardVariants> & { side?: "left" | "right"; closable?: boolean }) {}
    function Hidden({ size = "sm" }: { size?: "sm" }) {}
    export { Card, cardVariants, type CardProps }`
  assert.deepEqual(exportsOf(source), ['Card', 'cardVariants'])
  assert.deepEqual(propsOf(source), [
    { part: 'Card', name: 'variant', type: '"default" | "muted"', default: 'default' },
    { part: 'Card', name: 'side', type: '"left" | "right"', default: 'left' },
    { part: 'Card', name: 'closable', type: 'boolean', default: 'true' },
  ])
})
