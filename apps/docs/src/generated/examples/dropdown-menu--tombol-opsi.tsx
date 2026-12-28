import { DotsThreeIcon } from "@phosphor-icons/react"
import { Button } from "@oceancn/react/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@oceancn/react/dropdown-menu"

export default function Contoh() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="Opsi" render={<Button variant="ghost" size="icon" />}>
        <DotsThreeIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem>Buka</DropdownMenuItem>
        <DropdownMenuItem>Bagikan</DropdownMenuItem>
        <DropdownMenuItem disabled>Pindahkan</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Hapus</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
