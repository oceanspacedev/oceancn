<script setup lang="ts">
import { ref } from "vue"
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
} from "@oceanui/vue/context-menu"

const hidden = ref(false)
const sort = ref("nama")
</script>

<template>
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
        <ContextMenuCheckboxItem v-model="hidden">Tampilkan berkas tersembunyi</ContextMenuCheckboxItem>
      </ContextMenuGroup>
      <ContextMenuSeparator />
      <ContextMenuRadioGroup v-model="sort">
        <ContextMenuLabel>Urutkan</ContextMenuLabel>
        <ContextMenuRadioItem value="nama">Nama</ContextMenuRadioItem>
        <ContextMenuRadioItem value="tanggal">Tanggal diubah</ContextMenuRadioItem>
      </ContextMenuRadioGroup>
      <ContextMenuSeparator />
      <ContextMenuItem variant="destructive">Hapus</ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
</template>
