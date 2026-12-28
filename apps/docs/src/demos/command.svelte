<script lang="ts">
  import ChartBarIcon from "phosphor-svelte/lib/ChartBarIcon"
  import CreditCardIcon from "phosphor-svelte/lib/CreditCardIcon"
  import FolderIcon from "phosphor-svelte/lib/FolderIcon"
  import UserIcon from "phosphor-svelte/lib/UserIcon"
  import UsersIcon from "phosphor-svelte/lib/UsersIcon"
  import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut,
  } from "@oceanui/svelte/command"
</script>

<Command class="border-border w-full max-w-md border">
  <CommandInput placeholder="Cari halaman atau tindakan" />
  <CommandList>
    <CommandEmpty>Tidak ada hasil.</CommandEmpty>
    <CommandGroup heading="Halaman">
      <CommandItem value="Proyek">
        <FolderIcon />
        <span>Proyek</span>
      </CommandItem>
      <CommandItem value="Anggota">
        <UsersIcon />
        <span>Anggota</span>
      </CommandItem>
      <CommandItem value="Laporan" disabled>
        <ChartBarIcon />
        <span>Laporan</span>
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Pengaturan">
      <CommandItem value="Profil">
        <UserIcon />
        <span>Profil</span>
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
      <CommandItem value="Tagihan">
        <CreditCardIcon />
        <span>Tagihan</span>
        <CommandShortcut>⌘B</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
