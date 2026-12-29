// Pages as Laravel's starter kits write them, before and after cli/adapt.mjs.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { adapt, isOld } from '../cli/adapt.mjs'

/** Compares without looking at line breaks: a formatter decides about those. */
const flat = (text) => text.replace(/\s+/g, ' ').replace(/ ?([<>{}()]) ?/g, '$1').trim()
const becomes = (id, before, after) => {
  const result = adapt(id, before)
  assert.equal(flat(result), flat(after))
  assert.equal(isOld(id, result), false)
  assert.equal(adapt(id, result), result, 'a second run changes nothing')
}

test('React: asChild becomes render', () => {
  becomes('react', '<SidebarMenuButton size="lg" asChild>\n    <Link href={dashboard()} prefetch>\n        <AppLogo />\n    </Link>\n</SidebarMenuButton>', '<SidebarMenuButton size="lg" render={<Link href={dashboard()} prefetch />}><AppLogo /></SidebarMenuButton>')
  becomes('react', '<DialogClose asChild><Button variant="secondary">Cancel</Button></DialogClose>', '<DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>')
  becomes('react', '<Button disabled={busy} asChild><button type="submit">Hapus</button></Button>', '<Button disabled={busy} render={<button type="submit" />}>Hapus</Button>')
})

test('React: what looks like the end of a tag or an element is not always one', () => {
  becomes(
    'react',
    `<DialogClose asChild>
    <Button
        title={"a > b"}
        onClick={() => { /* it's > */ list.filter((x) => x > 1); return \`\${"}"}\` }}
    >
        <Button>dalam</Button> {ada && <b>1 &gt; 0</b>}
    </Button>
</DialogClose>`,
    `<DialogClose render={<Button title={"a > b"} onClick={() => { /* it's > */ list.filter((x) => x > 1); return \`\${"}"}\` }} />}>
        <Button>dalam</Button> {ada && <b>1 &gt; 0</b>}
</DialogClose>`,
  )
})

test('React: one inside the other', () => {
  becomes(
    'react',
    '<Tooltip><TooltipTrigger asChild><DialogTrigger asChild><Button>Buka</Button></DialogTrigger></TooltipTrigger></Tooltip>',
    '<Tooltip><TooltipTrigger render={<DialogTrigger render={<Button />} />}>Buka</TooltipTrigger></Tooltip>',
  )
})

test('React: Base UI hears what is a real button', () => {
  becomes('react', '<DropdownMenuItem asChild><Link href="/" as="button">Keluar</Link></DropdownMenuItem>', '<DropdownMenuItem nativeButton render={<Link href="/" as="button" />}>Keluar</DropdownMenuItem>')
  becomes('react', '<DialogTrigger asChild><a href="/">Buka</a></DialogTrigger>', '<DialogTrigger nativeButton={false} render={<a href="/" />}>Buka</DialogTrigger>')
})

test('React: a link that looks like a button stays a link', () => {
  becomes(
    'react',
    `import { Button } from '@/components/ui/button';
<Button key={item.href} size="sm" variant="ghost" asChild className="w-full"><Link href={item.href} className="gap-3">{item.title}</Link></Button>`,
    `import { cn } from "@/lib/utils";
import { buttonVariants } from '@/components/ui/button';
<Link key={item.href} href={item.href} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "w-full", "gap-3")}>{item.title}</Link>`,
  )
  becomes(
    'react',
    `import { Button } from '@/components/ui/button';
<><Button asChild><a href="/">Beranda</a></Button><Button>Simpan</Button></>`,
    `import { Button, buttonVariants } from '@/components/ui/button';
<><a href="/" className={buttonVariants()}>Beranda</a><Button>Simpan</Button></>`,
  )
})

test('React: a menu label gets the group that Base UI insists on, once', () => {
  becomes(
    'react',
    `import {
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
<><DropdownMenuLabel className="p-0">Akun</DropdownMenuLabel><DropdownMenuSeparator /></>`,
    `import {
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuGroup,
} from '@/components/ui/dropdown-menu';
<><DropdownMenuGroup><DropdownMenuLabel className="p-0">Akun</DropdownMenuLabel></DropdownMenuGroup><DropdownMenuSeparator /></>`,
  )
  const grouped = '<SelectGroup><SelectLabel>Buah</SelectLabel></SelectGroup>'
  assert.equal(adapt('react', grouped), grouped)
})

test('React: a button in a form still submits it', () => {
  becomes(
    'react',
    `<><Form {...update.form()}>{({ processing }) => (<><Button disabled={processing}>Simpan</Button><Button type="button">Batal</Button>
      <DialogClose asChild><Button variant="secondary">Tutup</Button></DialogClose><Button asChild><button type="submit">Hapus</button></Button></>)}</Form><Button>Di luar</Button></>`,
    `<><Form {...update.form()}>{({ processing }) => (<><Button type="submit" disabled={processing}>Simpan</Button><Button type="button">Batal</Button>
      <DialogClose render={<Button variant="secondary" />}>Tutup</DialogClose><Button render={<button type="submit" />}>Hapus</Button></>)}</Form><Button>Di luar</Button></>`,
  )
})

test('React: the delay of a tooltip has another name', () => {
  becomes('react', '<TooltipProvider delayDuration={0}>{app}</TooltipProvider>', '<TooltipProvider delay={0}>{app}</TooltipProvider>')
})

test('leaves alone, and points at, what it cannot place', () => {
  for (const text of ['<Button asChild>{link}</Button>', '<Button asChild={isLink}><a href="/">x</a></Button>', '<Button asChild>{/* catatan */}<a href="/">x</a></Button>']) {
    assert.equal(adapt('react', text), text)
    assert.equal(isOld('react', text), true, text)
  }
  for (const text of ['function Tombol({ asChild = false }) {}', '<Button asChild']) {
    assert.equal(adapt('react', text), text)
    assert.equal(isOld('react', text), false, text)
  }
  const vue = '<Button as-child><Link href="/">x</Link></Button>'
  assert.equal(adapt('vue', vue), vue)
  assert.equal(isOld('vue', vue), false)
})

test('Svelte: a child gets all the props', () => {
  becomes(
    'svelte',
    `<DropdownMenuTrigger asChild>
    {#snippet children(props)}
        <SidebarMenuButton
            size="lg"
            onclick={props.onclick}
            aria-expanded={props['aria-expanded']}
        >
            <UserInfo {user} />
        </SidebarMenuButton>
    {/snippet}
</DropdownMenuTrigger>`,
    '<DropdownMenuTrigger>{#snippet child({ props })}<SidebarMenuButton {...props} size="lg"><UserInfo {user} /></SidebarMenuButton>{/snippet}</DropdownMenuTrigger>',
  )
  becomes(
    'svelte',
    '<DropdownMenuItem asChild>{#snippet children(props)}<Link class={props.class} href={logout()} onclick={handleLogout(props.onClick)}>Keluar</Link>{/snippet}</DropdownMenuItem>',
    '<DropdownMenuItem>{#snippet child({ props })}<Link {...props} href={logout()} onclick={handleLogout()}>Keluar</Link>{/snippet}</DropdownMenuItem>',
  )
})

test('Svelte: a link that looks like a button stays a link', () => {
  becomes(
    'svelte',
    `<script lang="ts">
    import { Button } from '@/components/ui/button';
    import { toUrl } from '@/lib/utils';
</script>
<Button variant="ghost" class="w-full {active ? 'bg-muted' : ''}" asChild>{#snippet children(props)}<Link href="/" class={props.class}>Profil</Link>{/snippet}</Button>`,
    `<script lang="ts">
    import { buttonVariants } from '@/components/ui/button';
    import { toUrl, cn } from '@/lib/utils';
</script>
<Link href="/" class={cn(buttonVariants({ variant: "ghost" }), \`w-full \${active ? 'bg-muted' : ''}\`)}>Profil</Link>`,
  )
})

test('Svelte: the sidebar no longer gives stores, and the code input gives cells', () => {
  becomes(
    'svelte',
    `<script>const { isMobile, state: sidebarState } = useSidebar();</script>
<SidebarProvider defaultOpen={isOpen}><SidebarMenuButton isActive tooltip={item.title} /></SidebarProvider>
<DropdownMenu class="w-full"><p>{$sidebarState === 'collapsed' && !$isMobile}</p></DropdownMenu>`,
    `<script>const sidebar = useSidebar();</script>
<SidebarProvider open={isOpen}><SidebarMenuButton isActive tooltipContent={item.title} /></SidebarProvider>
<DropdownMenu><p>{sidebar.state === 'collapsed' && !sidebar.isMobile}</p></DropdownMenu>`,
  )
  becomes(
    'svelte',
    '<InputOTP maxlength={6}>\n    <InputOTPGroup>\n        {#each { length: 6 } as _, i (i)}\n            <InputOTPSlot index={i} />\n        {/each}\n    </InputOTPGroup>\n</InputOTP>',
    '<InputOTP maxlength={6}>{#snippet children({ cells })}<InputOTPGroup>{#each cells as cell (cell)}<InputOTPSlot {cell} />{/each}</InputOTPGroup>{/snippet}</InputOTP>',
  )
})
