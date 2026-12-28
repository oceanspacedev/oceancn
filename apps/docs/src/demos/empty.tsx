import { FolderOpenIcon } from "@phosphor-icons/react"
import { Button } from "@oceancn/react/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@oceancn/react/empty"

export default function EmptyDemo() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpenIcon />
        </EmptyMedia>
        <EmptyTitle>Belum ada proyek</EmptyTitle>
        <EmptyDescription>Buat proyek pertama untuk mulai mengundang tim.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Buat proyek</Button>
      </EmptyContent>
    </Empty>
  )
}
