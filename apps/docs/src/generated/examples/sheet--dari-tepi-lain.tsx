import { Button } from "@oceancn/react/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@oceancn/react/sheet"

export default function Contoh() {
  return (
    <div className="flex flex-wrap gap-2">
      <Sheet>
        <SheetTrigger render={<Button variant="secondary" />}>Dari kiri</SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Dari kiri</SheetTitle>
            <SheetDescription>Panel ini masuk dari tepi yang Anda pilih.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <Sheet>
        <SheetTrigger render={<Button variant="secondary" />}>Dari bawah</SheetTrigger>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Dari bawah</SheetTitle>
            <SheetDescription>Panel ini masuk dari tepi yang Anda pilih.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  )
}
