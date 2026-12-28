import { Separator } from "@oceancn/react/separator"

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm text-sm">
      <p className="font-medium">oceancn/ui</p>
      <p className="text-muted-foreground">Satu gaya untuk tiga framework.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Panduan</span>
        <Separator orientation="vertical" />
        <span>Komponen</span>
        <Separator orientation="vertical" />
        <span>Kode sumber</span>
      </div>
    </div>
  )
}
