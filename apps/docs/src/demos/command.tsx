import {
  ChartBarIcon,
  CreditCardIcon,
  FolderIcon,
  UserIcon,
  UsersIcon,
} from "@phosphor-icons/react"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@oceancn/react/command"

export default function CommandDemo() {
  return (
    <Command className="border-border w-full max-w-md border">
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
  )
}
