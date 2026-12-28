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
import { Field, FieldLabel } from "@oceanui/react/field"
import { Input } from "@oceanui/react/input"

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Ubah profil</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ubah profil</DialogTitle>
          <DialogDescription>Nama ini terlihat oleh anggota tim Anda.</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="nama-profil-react">Nama</FieldLabel>
          <Input id="nama-profil-react" defaultValue="Rina Amalia" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary" />}>Batal</DialogClose>
          <Button>Simpan</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
