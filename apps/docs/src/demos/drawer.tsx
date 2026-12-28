import { Button } from "@oceanui/react/button"
import { Checkbox } from "@oceanui/react/checkbox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@oceanui/react/drawer"
import { Label } from "@oceanui/react/label"

export default function DrawerDemo() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="secondary" />}>Buka filter</DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Filter transaksi</DrawerTitle>
            <DrawerDescription>Tampilkan hanya transaksi yang Anda butuhkan.</DrawerDescription>
          </DrawerHeader>
          <div className="grid gap-3 p-4">
            <Label>
              <Checkbox defaultChecked />
              Pemasukan
            </Label>
            <Label>
              <Checkbox defaultChecked />
              Pengeluaran
            </Label>
            <Label>
              <Checkbox />
              Transfer antar rekening
            </Label>
          </div>
          <DrawerFooter>
            <DrawerClose render={<Button variant="default" />}>Terapkan</DrawerClose>
            <DrawerClose render={<Button variant="ghost" />}>Batal</DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
