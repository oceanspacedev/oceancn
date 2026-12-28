import { Button } from "@oceancn/react/button"
import { Checkbox } from "@oceancn/react/checkbox"
import { Label } from "@oceancn/react/label"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@oceancn/react/sheet"

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="secondary" />}>Buka filter</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filter</SheetTitle>
          <SheetDescription>Persempit daftar proyek.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 px-6">
          <Label>
            <Checkbox defaultChecked />
            Aktif
          </Label>
          <Label>
            <Checkbox />
            Diarsipkan
          </Label>
        </div>
        <SheetFooter>
          <Button>Terapkan</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
