<script setup lang="ts">
import { PhChartBar, PhCreditCard, PhFolder, PhUser, PhUsers } from "@phosphor-icons/vue"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@oceanui/vue/command"
</script>

<template>
  <Command class="border-border w-full max-w-md border">
    <CommandInput placeholder="Cari halaman atau tindakan" />
    <CommandList>
      <CommandEmpty>Tidak ada hasil.</CommandEmpty>
      <CommandGroup heading="Halaman">
        <CommandItem value="Proyek">
          <PhFolder />
          <span>Proyek</span>
        </CommandItem>
        <CommandItem value="Anggota">
          <PhUsers />
          <span>Anggota</span>
        </CommandItem>
        <CommandItem value="Laporan" disabled>
          <PhChartBar />
          <span>Laporan</span>
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Pengaturan">
        <CommandItem value="Profil">
          <PhUser />
          <span>Profil</span>
          <CommandShortcut>⌘P</CommandShortcut>
        </CommandItem>
        <CommandItem value="Tagihan">
          <PhCreditCard />
          <span>Tagihan</span>
          <CommandShortcut>⌘B</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
</template>
