import { DotsThreeIcon, ShieldCheckIcon } from "@phosphor-icons/react"
import { Avatar, AvatarFallback } from "@oceanui/react/avatar"
import { Button } from "@oceanui/react/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@oceanui/react/item"

const members = [
  { name: "Rina Ayu", initials: "RA", role: "Pemilik" },
  { name: "Bagas Saputra", initials: "BS", role: "Editor" },
]

export default function ItemDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <ShieldCheckIcon />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Verifikasi dua langkah</ItemTitle>
          <ItemDescription>Minta kode tambahan setiap kali masuk.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button variant="secondary" size="sm">Aktifkan</Button>
        </ItemActions>
      </Item>
      <ItemGroup className="gap-0">
        {members.map((member) => (
          <Item key={member.name} size="sm" role="listitem">
            <ItemMedia>
              <Avatar>
                <AvatarFallback>{member.initials}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{member.name}</ItemTitle>
              <ItemDescription>{member.role}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button variant="ghost" size="icon-sm" aria-label={`Opsi untuk ${member.name}`}>
                <DotsThreeIcon />
              </Button>
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </div>
  )
}
