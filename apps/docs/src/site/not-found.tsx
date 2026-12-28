import { CompassIcon } from "@phosphor-icons/react"
import { Button, buttonVariants } from "@oceanui/react/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@oceanui/react/empty"

export function NotFound({ home }: { home: string }) {
  return (
    <Empty className="max-w-lg flex-none">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CompassIcon />
        </EmptyMedia>
        <EmptyTitle role="heading" aria-level={1}>
          Halaman tidak ditemukan
        </EmptyTitle>
        <EmptyDescription>Alamatnya mungkin salah ketik, atau halamannya sudah tidak ada.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent className="flex-row flex-wrap justify-center">
        <Button data-open-search>Cari komponen</Button>
        <a href={home} className={buttonVariants({ variant: "secondary" })}>
          Ke beranda
        </a>
      </EmptyContent>
    </Empty>
  )
}
