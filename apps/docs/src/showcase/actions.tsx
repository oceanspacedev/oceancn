import { useEffect, useRef, useState } from "react"
import {
  CaretDownIcon, CheckIcon, CopyIcon, DotsThreeIcon, FunnelSimpleIcon, LinkIcon, MagnifyingGlassIcon, MinusIcon, PencilSimpleIcon, PlusIcon,
  ShareNetworkIcon, StarIcon, TextAlignCenterIcon, TextAlignLeftIcon, TextAlignRightIcon, TextBIcon, TextItalicIcon, TextUnderlineIcon, TrashIcon,
} from "@phosphor-icons/react"
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger,
} from "@oceanui/react/alert-dialog"
import { Badge } from "@oceanui/react/badge"
import { Button } from "@oceanui/react/button"
import { ButtonGroup, ButtonGroupText } from "@oceanui/react/button-group"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@oceanui/react/dialog"
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioGroup,
  DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger,
} from "@oceanui/react/dropdown-menu"
import { Input } from "@oceanui/react/input"
import { Kbd } from "@oceanui/react/kbd"
import { Label } from "@oceanui/react/label"
import { Spinner } from "@oceanui/react/spinner"
import { ToggleGroup, ToggleGroupItem } from "@oceanui/react/toggle-group"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@oceanui/react/tooltip"

export function Buttons() {
  const [step, setStep] = useState<"idle" | "saving" | "saved">("idle")
  function save() {
    setStep("saving")
    setTimeout(() => setStep("saved"), 1400)
    setTimeout(() => setStep("idle"), 3200)
  }

  return (
    <div className="grid w-48 gap-2.5">
      <Button variant="secondary">
        <PlusIcon data-icon="inline-start" />
        Proyek baru
      </Button>
      <Button onClick={save} disabled={step === "saving"}>
        {step === "saving" && <Spinner data-icon="inline-start" />}
        {step === "saved" && <CheckIcon data-icon="inline-start" />}
        {{ idle: "Simpan perubahan", saving: "Menyimpan", saved: "Tersimpan" }[step]}
      </Button>
      <Button variant="secondary" disabled>
        <Spinner data-icon="inline-start" />
        Memuat data
      </Button>
      <Button variant="destructive">
        <TrashIcon data-icon="inline-start" />
        Hapus proyek
      </Button>
    </div>
  )
}

export function ButtonGroups() {
  const [action, setAction] = useState("Terbitkan")
  const [count, setCount] = useState(2)

  return (
    <div className="grid justify-items-center gap-4">
      <ButtonGroup>
        <Button>{action}</Button>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button size="icon" aria-label="Pilih tindakan" />}>
            <CaretDownIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-44" align="end">
            <DropdownMenuRadioGroup value={action} onValueChange={setAction}>
              {["Terbitkan", "Jadwalkan", "Simpan draf"].map((name) => (
                <DropdownMenuRadioItem key={name} value={name} closeOnClick>
                  {name}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
      <ButtonGroup aria-label="Jumlah kursi">
        <Button variant="secondary" size="icon" aria-label="Kurangi" disabled={count === 0} onClick={() => setCount(count - 1)}>
          <MinusIcon />
        </Button>
        <ButtonGroupText className="w-12 justify-center tabular-nums" aria-live="polite">
          {count}
        </ButtonGroupText>
        <Button variant="secondary" size="icon" aria-label="Tambah" disabled={count === 5} onClick={() => setCount(count + 1)}>
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup className="w-64">
        <Input placeholder="Cari pesanan" aria-label="Cari pesanan" />
        <Button variant="secondary" size="icon" aria-label="Cari">
          <MagnifyingGlassIcon />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Pesanan baru">
          <PlusIcon />
        </Button>
      </ButtonGroup>
    </div>
  )
}

export function ToggleGroups() {
  return (
    <div className="grid justify-items-center gap-4">
      <ToggleGroup variant="outline" multiple defaultValue={["tebal", "garis-bawah"]} aria-label="Gaya teks">
        <ToggleGroupItem value="tebal" aria-label="Tebal">
          <TextBIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="miring" aria-label="Miring">
          <TextItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="garis-bawah" aria-label="Garis bawah">
          <TextUnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup variant="outline" spacing={0} defaultValue={["kiri"]} aria-label="Perataan">
        <ToggleGroupItem value="kiri" aria-label="Rata kiri">
          <TextAlignLeftIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="tengah" aria-label="Rata tengah">
          <TextAlignCenterIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="kanan" aria-label="Rata kanan">
          <TextAlignRightIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup defaultValue={["minggu"]} aria-label="Rentang waktu">
        <ToggleGroupItem value="hari">Hari</ToggleGroupItem>
        <ToggleGroupItem value="minggu">Minggu</ToggleGroupItem>
        <ToggleGroupItem value="bulan">Bulan</ToggleGroupItem>
        <ToggleGroupItem value="tahun" disabled>
          Tahun
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}

const invoices = [
  { id: "INV-012", status: "Lunas", total: 450 },
  { id: "INV-013", status: "Tertunda", total: 1200 },
  { id: "INV-014", status: "Terlambat", total: 320 },
]

export function DropdownMenus() {
  const [shown, setShown] = useState(["Lunas", "Tertunda"])
  const [order, setOrder] = useState("Terbaru")
  const rows = invoices
    .filter(({ status }) => shown.includes(status))
    .sort((a, b) => (order === "Terbaru" ? b.id.localeCompare(a.id) : b.total - a.total))

  return (
    <div className="grid w-full max-w-72 gap-4">
      <div className="flex items-center gap-2.5">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="secondary" />}>
            <FunnelSimpleIcon data-icon="inline-start" />
            Status
            <Badge variant="secondary" className="tabular-nums">
              {shown.length}
            </Badge>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-44" align="start">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Tampilkan</DropdownMenuLabel>
              {invoices.map(({ status }) => (
                <DropdownMenuCheckboxItem
                  key={status}
                  checked={shown.includes(status)}
                  closeOnClick={false}
                  onCheckedChange={(on) => setShown(on ? [...shown, status] : shown.filter((other) => other !== status))}
                >
                  {status}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" />}>
            {order}
            <CaretDownIcon data-icon="inline-end" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-40" align="start">
            <DropdownMenuRadioGroup value={order} onValueChange={setOrder}>
              <DropdownMenuRadioItem value="Terbaru" closeOnClick>Terbaru</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="Terbesar" closeOnClick>Terbesar</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="secondary" size="icon" className="ml-auto" aria-label="Tindakan lain" />}>
            <DotsThreeIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48" align="end">
            <DropdownMenuItem>
              <CopyIcon />
              Duplikat
              <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>
              <PencilSimpleIcon />
              Ganti nama
              <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <TrashIcon />
              Hapus
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <ul className="h-24 text-sm" aria-live="polite">
        {rows.map(({ id, status, total }) => (
          <li key={id} className="flex h-8 items-center gap-3">
            {id}
            <span className="text-muted-foreground">{status}</span>
            <span className="ml-auto tabular-nums">{total.toLocaleString("id-ID")} rb</span>
          </li>
        ))}
        {rows.length === 0 && <li className="flex h-8 items-center text-muted-foreground">Tidak ada faktur.</li>}
      </ul>
    </div>
  )
}

export function Dialogs() {
  const [name, setName] = useState("Toko Laut")
  const [open, setOpen] = useState(false)

  return (
    <div className="grid justify-items-center gap-4">
      <p className="text-base font-semibold" aria-live="polite">
        {name}
      </p>
      <div className="flex gap-2.5">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button variant="secondary" />}>Ganti nama</DialogTrigger>
          <DialogContent>
            <form
              className="contents"
              onSubmit={(event) => {
                event.preventDefault()
                setName(String(new FormData(event.currentTarget).get("nama")).trim() || name)
                setOpen(false)
              }}
            >
              <DialogHeader>
                <DialogTitle>Ganti nama toko</DialogTitle>
                <DialogDescription>Nama ini tampil di semua faktur.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-2">
                <Label htmlFor="beranda-nama">Nama toko</Label>
                <Input id="beranda-nama" name="nama" defaultValue={name} />
              </div>
              <DialogFooter>
                <DialogClose render={<Button type="button" variant="secondary" />}>Batal</DialogClose>
                <Button type="submit">Simpan</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive" />}>Tutup toko</AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Tutup {name}?</AlertDialogTitle>
              <AlertDialogDescription>Pelanggan tidak bisa memesan lagi. Data pesanan lama tetap tersimpan.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Batal</AlertDialogCancel>
              <AlertDialogAction variant="destructive">Tutup toko</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}

const tools = [
  { name: "Bagikan", key: "S", Icon: ShareNetworkIcon },
  { name: "Salin tautan", key: "L", Icon: LinkIcon },
  { name: "Tandai", key: "B", Icon: StarIcon },
]

/** The first tooltip is open while the cell is well inside the window, so that it never covers the bar at the top. */
export function Tooltips() {
  const [inside, setInside] = useState(false)
  const [other, setOther] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInside(entry.isIntersecting), { rootMargin: "-120px 0px -40px" })
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <TooltipProvider>
      <div ref={box} className="flex gap-2">
        {tools.map(({ name, key, Icon }, index) => (
          <Tooltip key={name} {...(index === 0 ? { open: inside && !other } : { onOpenChange: setOther })}>
            <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label={name} />}>
              <Icon />
            </TooltipTrigger>
            <TooltipContent>
              {name} <Kbd>{key}</Kbd>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
