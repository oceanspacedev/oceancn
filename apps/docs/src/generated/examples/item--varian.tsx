import { Item, ItemContent, ItemDescription, ItemTitle } from "@oceanui/react/item"

export default function Contoh() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Garis tepi</ItemTitle>
          <ItemDescription>Untuk baris yang berdiri sendiri.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>Redup</ItemTitle>
          <ItemDescription>Untuk keterangan di sela isi lain.</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  )
}
