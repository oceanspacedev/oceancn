<script setup lang="ts">
import { ref } from "vue"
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
} from "@oceanui/vue/menubar"

const ruler = ref(true)
const zoom = ref("100")
</script>

<template>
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
        <MenubarCheckboxItem v-model="ruler">Penggaris</MenubarCheckboxItem>
        <MenubarSeparator />
        <MenubarRadioGroup v-model="zoom">
          <MenubarRadioItem value="75">75%</MenubarRadioItem>
          <MenubarRadioItem value="100">100%</MenubarRadioItem>
          <MenubarRadioItem value="150">150%</MenubarRadioItem>
        </MenubarRadioGroup>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
</template>
