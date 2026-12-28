# Menubar (Svelte)

Deretan menu seperti di aplikasi desktop.

Pasang: `npx -y oceancn@latest add menubar`

```ts
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarGroup,
  MenubarSeparator,
  MenubarLabel,
  MenubarItem,
  MenubarShortcut,
  MenubarCheckboxItem,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
} from "@/components/ui/menubar"
```

## Contoh

```svelte
<script lang="ts">
  import {
    Menubar,
    MenubarCheckboxItem,
    MenubarContent,
    MenubarGroup,
    MenubarItem,
    MenubarMenu,
    MenubarRadioGroup,
    MenubarRadioItem,
    MenubarSeparator,
    MenubarShortcut,
    MenubarSub,
    MenubarSubContent,
    MenubarSubTrigger,
    MenubarTrigger,
  } from "@/components/ui/menubar"

  let ruler = $state(true)
  let zoom = $state("100")
</script>

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>Berkas</MenubarTrigger>
    <MenubarContent>
      <MenubarGroup>
        <MenubarItem>
          Dokumen baru
          <MenubarShortcut>⌘N</MenubarShortcut>
        </MenubarItem>
        <MenubarItem>
          Buka
          <MenubarShortcut>⌘O</MenubarShortcut>
        </MenubarItem>
        <MenubarSub>
          <MenubarSubTrigger>Ekspor</MenubarSubTrigger>
          <MenubarSubContent>
            <MenubarItem>PDF</MenubarItem>
            <MenubarItem>Word</MenubarItem>
          </MenubarSubContent>
        </MenubarSub>
      </MenubarGroup>
      <MenubarSeparator />
      <MenubarItem variant="destructive">Hapus dokumen</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>Edit</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        Urungkan
        <MenubarShortcut>⌘Z</MenubarShortcut>
      </MenubarItem>
      <MenubarItem disabled>Ulangi</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>Tampilan</MenubarTrigger>
    <MenubarContent>
      <MenubarCheckboxItem bind:checked={ruler}>Penggaris</MenubarCheckboxItem>
      <MenubarSeparator />
      <MenubarRadioGroup bind:value={zoom}>
        <MenubarRadioItem value="75">75%</MenubarRadioItem>
        <MenubarRadioItem value="100">100%</MenubarRadioItem>
        <MenubarRadioItem value="150">150%</MenubarRadioItem>
      </MenubarRadioGroup>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| MenubarCheckboxItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| MenubarRadioItem | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| MenubarLabel | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |
| MenubarSubTrigger | `inset` | `boolean` |  | Beri ruang di kiri, sejajar dengan item yang punya ikon |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/menubar
