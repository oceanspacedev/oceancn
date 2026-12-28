import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import { Button } from "@oceancn/react/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@oceancn/react/empty"

export default function Contoh() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <MagnifyingGlassIcon />
        </EmptyMedia>
        <EmptyTitle>Tidak ada yang cocok</EmptyTitle>
        <EmptyDescription>Coba kata lain, atau hapus filternya.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="secondary">Hapus filter</Button>
      </EmptyContent>
    </Empty>
  )
}
