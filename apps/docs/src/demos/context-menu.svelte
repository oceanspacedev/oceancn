<script lang="ts">
  import {
    ContextMenu,
    ContextMenuCheckboxItem,
    ContextMenuContent,
    ContextMenuGroup,
    ContextMenuItem,
    ContextMenuLabel,
    ContextMenuRadioGroup,
    ContextMenuRadioItem,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuTrigger,
  } from "@oceancn/svelte/context-menu"

  let hidden = $state(false)
  let sort = $state("nama")
</script>

<ContextMenu>
  <ContextMenuTrigger class="border-border text-muted-foreground flex h-40 w-full max-w-sm items-center justify-center rounded-lg border border-dashed text-sm">
    Klik kanan di sini
  </ContextMenuTrigger>
  <ContextMenuContent class="w-64">
    <ContextMenuGroup>
      <ContextMenuItem>
        Folder baru
        <ContextMenuShortcut>⇧⌘N</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem disabled>Tempel</ContextMenuItem>
      <ContextMenuSub>
        <ContextMenuSubTrigger>Bagikan</ContextMenuSubTrigger>
        <ContextMenuSubContent>
          <ContextMenuItem>Salin tautan</ContextMenuItem>
          <ContextMenuItem>Kirim lewat email</ContextMenuItem>
        </ContextMenuSubContent>
      </ContextMenuSub>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuGroup>
      <ContextMenuCheckboxItem bind:checked={hidden}>Tampilkan berkas tersembunyi</ContextMenuCheckboxItem>
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuRadioGroup bind:value={sort}>
      <ContextMenuLabel>Urutkan</ContextMenuLabel>
      <ContextMenuRadioItem value="nama">Nama</ContextMenuRadioItem>
      <ContextMenuRadioItem value="tanggal">Tanggal diubah</ContextMenuRadioItem>
    </ContextMenuRadioGroup>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive">Hapus</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
