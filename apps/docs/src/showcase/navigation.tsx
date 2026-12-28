import { useState } from "react"
import { ChartBarIcon, CreditCardIcon, FolderIcon, UserIcon, UsersIcon } from "@phosphor-icons/react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@oceanui/react/accordion"
import { Badge } from "@oceanui/react/badge"
import {
  Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut,
} from "@oceanui/react/command"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@oceanui/react/pagination"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@oceanui/react/tabs"

export function TabSets() {
  return (
    <div className="grid w-full max-w-72 gap-7">
      <Tabs defaultValue="ringkasan">
        <TabsList>
          <TabsTrigger value="ringkasan">Ringkasan</TabsTrigger>
          <TabsTrigger value="aktivitas">Aktivitas</TabsTrigger>
          <TabsTrigger value="anggota" disabled>
            Anggota
          </TabsTrigger>
        </TabsList>
        <TabsContent value="ringkasan">12 proyek aktif bulan ini.</TabsContent>
        <TabsContent value="aktivitas">Rina menerbitkan versi 4.</TabsContent>
      </Tabs>
      <Tabs defaultValue="masuk">
        <TabsList variant="line">
          <TabsTrigger value="masuk">
            Masuk <Badge variant="secondary">3</Badge>
          </TabsTrigger>
          <TabsTrigger value="terkirim">Terkirim</TabsTrigger>
          <TabsTrigger value="arsip">Arsip</TabsTrigger>
        </TabsList>
        <TabsContent value="masuk">Tiga pesan belum dibaca.</TabsContent>
        <TabsContent value="terkirim">Pesan terakhir kemarin sore.</TabsContent>
        <TabsContent value="arsip">Arsip masih kosong.</TabsContent>
      </Tabs>
    </div>
  )
}

export function Questions() {
  return (
    <Accordion defaultValue={["biaya"]} className="w-full max-w-80">
      <AccordionItem value="biaya">
        <AccordionTrigger>Bagaimana biayanya dihitung?</AccordionTrigger>
        <AccordionContent>Per anggota aktif, setiap bulan.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="berhenti">
        <AccordionTrigger>Bisakah saya berhenti kapan saja?</AccordionTrigger>
        <AccordionContent>Bisa. Paket tetap aktif sampai akhir bulan.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="data">
        <AccordionTrigger>Di mana data saya disimpan?</AccordionTrigger>
        <AccordionContent>Di Jakarta, dengan cadangan di Singapura.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

export function Commands() {
  return (
    <Command className="border-border w-full max-w-80 border shadow-lg">
      <CommandInput placeholder="Cari halaman" />
      <CommandList>
        <CommandEmpty>Tidak ada hasil.</CommandEmpty>
        <CommandGroup heading="Halaman">
          <CommandItem value="Proyek">
            <FolderIcon />
            <span>Proyek</span>
            <CommandShortcut>⌘1</CommandShortcut>
          </CommandItem>
          <CommandItem value="Anggota">
            <UsersIcon />
            <span>Anggota</span>
            <CommandShortcut>⌘2</CommandShortcut>
          </CommandItem>
          <CommandItem value="Laporan" disabled>
            <ChartBarIcon />
            <span>Laporan</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Akun">
          <CommandItem value="Profil">
            <UserIcon />
            <span>Profil</span>
          </CommandItem>
          <CommandItem value="Tagihan">
            <CreditCardIcon />
            <span>Tagihan</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

export function Pages() {
  const [page, setPage] = useState(2)
  const go = (next: number) => ({
    href: "#",
    onClick: (event: React.MouseEvent) => {
      event.preventDefault()
      setPage(Math.min(Math.max(next, 1), 4))
    },
  })

  return (
    <div className="grid justify-items-center gap-3">
      <p className="text-muted-foreground tabular-nums" aria-live="polite">
        {page * 10 - 9}–{page * 10} dari 40 pesanan
      </p>
      <Pagination aria-label="Halaman pesanan">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious text="" aria-label="Sebelumnya" aria-disabled={page === 1} className="aria-disabled:opacity-50" {...go(page - 1)} />
          </PaginationItem>
          {[1, 2, 3, 4].map((number) => (
            <PaginationItem key={number}>
              <PaginationLink isActive={number === page} {...go(number)}>
                {number}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext text="" aria-label="Berikutnya" aria-disabled={page === 4} className="aria-disabled:opacity-50" {...go(page + 1)} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}
