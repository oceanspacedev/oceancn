/** Four things to try on the foundations page, one for each way components move. */
import type { ReactNode } from "react"
import { CopyIcon, PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react"
import { Button } from "@oceancn/react/button"
import { Checkbox } from "@oceancn/react/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@oceancn/react/dropdown-menu"
import { Label } from "@oceancn/react/label"
import { Switch } from "@oceancn/react/switch"
import { Tabs, TabsList, TabsTrigger } from "@oceancn/react/tabs"

function Tile({ title, time, note, children }: { title: string; time: string; note: string; children: ReactNode }) {
  return (
    <li className="border-border bg-card row-span-2 grid grid-rows-subgrid gap-0 overflow-hidden rounded-lg border">
      <div className="flex min-h-36 flex-wrap items-center justify-center gap-3 p-6">{children}</div>
      <div className="border-hairline grid content-start gap-1 border-t px-4 py-3">
        <p className="flex items-baseline justify-between gap-3">
          <span className="text-sm font-medium">{title}</span>
          <span className="text-muted-foreground font-mono text-xs">{time}</span>
        </p>
        <p className="text-muted-foreground text-[13px]">{note}</p>
      </div>
    </li>
  )
}

export function MotionTiles() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Tile title="Muncul" time="200 ms, pergi 150 ms" note="Datang dari sisi pemicunya, dan pergi lebih cepat daripada datang.">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="secondary" />}>Buka menu</DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-44">
            <DropdownMenuItem>
              <PencilSimpleIcon />
              Ganti nama
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon />
              Duplikat
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive">
              <TrashIcon />
              Hapus
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Tile>
      <Tile title="Berpindah" time="180 ms" note="Penanda pilihan meluncur ke pilihan berikutnya, di tab maupun di menu.">
        <Tabs defaultValue="hari">
          <TabsList>
            <TabsTrigger value="hari">Hari</TabsTrigger>
            <TabsTrigger value="minggu">Minggu</TabsTrigger>
            <TabsTrigger value="bulan">Bulan</TabsTrigger>
          </TabsList>
        </Tabs>
      </Tile>
      <Tile title="Ditekan" time="150 ms" note="Tombol mengecil sedikit selama ditekan, supaya terasa merespons.">
        <Button>Simpan</Button>
        <Button variant="secondary">Batal</Button>
      </Tile>
      <Tile title="Berubah" time="250 ms" note="Keadaan baru digambar, tidak langsung melompat.">
        <Label>
          <Switch defaultChecked />
          Aktif
        </Label>
        <Label>
          <Checkbox />
          Setuju
        </Label>
      </Tile>
    </ul>
  )
}
