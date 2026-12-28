import { Button } from "@oceanui/react/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@oceanui/react/dialog"

export default function Contoh() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Lihat kode undangan</DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Kode undangan</DialogTitle>
          <DialogDescription>Berlaku sampai hari Jumat.</DialogDescription>
        </DialogHeader>
        <p className="text-2xl font-semibold tracking-widest">LAUT-204</p>
        <DialogFooter>
          <DialogClose render={<Button />}>Selesai</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
