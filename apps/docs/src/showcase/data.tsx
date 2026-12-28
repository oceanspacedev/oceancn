import { useState } from "react"
import { ChatCircleIcon, CheckIcon, CreditCardIcon, TruckIcon } from "@phosphor-icons/react"
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@oceanui/react/avatar"
import { Badge } from "@oceanui/react/badge"
import { Button } from "@oceanui/react/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@oceanui/react/card"
import { Checkbox } from "@oceanui/react/checkbox"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@oceanui/react/item"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@oceanui/react/table"
import { Tabs, TabsList, TabsTrigger } from "@oceanui/react/tabs"

const orders = [
  { id: "INV-012", status: "Lunas", tint: "bg-success-tint text-success-text", total: "450.000" },
  { id: "INV-013", status: "Tertunda", tint: "bg-warning-tint text-warning-text", total: "1.200.000" },
  { id: "INV-014", status: "Gagal", tint: "bg-destructive-tint text-destructive-text", total: "320.000" },
]

export function Orders() {
  const [selected, setSelected] = useState(["INV-013"])

  return (
    <div className="border-border bg-card w-full max-w-80 overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-8">
              <Checkbox
                aria-label="Pilih semua faktur"
                checked={selected.length === orders.length}
                indeterminate={selected.length > 0 && selected.length < orders.length}
                onCheckedChange={(on) => setSelected(on ? orders.map((order) => order.id) : [])}
              />
            </TableHead>
            <TableHead>Faktur</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map(({ id, status, tint, total }) => (
            <TableRow key={id} data-state={selected.includes(id) ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={`Pilih ${id}`}
                  checked={selected.includes(id)}
                  onCheckedChange={(on) => setSelected(on ? [...selected, id] : selected.filter((other) => other !== id))}
                />
              </TableCell>
              <TableCell>{id}</TableCell>
              <TableCell>
                <Badge className={tint}>{status}</Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums">{total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export function Plan() {
  const [period, setPeriod] = useState("bulan")

  return (
    <Card className="w-full max-w-72">
      <CardHeader>
        <CardTitle>Paket Tim</CardTitle>
        <CardDescription>Untuk tim hingga 20 orang.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Tabs value={period} onValueChange={setPeriod}>
          <TabsList className="w-full">
            <TabsTrigger value="bulan">Bulanan</TabsTrigger>
            <TabsTrigger value="tahun">Tahunan</TabsTrigger>
          </TabsList>
        </Tabs>
        <p>
          <span className="text-2xl font-semibold tabular-nums">{period === "bulan" ? "Rp 450.000" : "Rp 360.000"}</span>
          <span className="text-muted-foreground"> per bulan</span>
        </p>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Pilih paket</Button>
      </CardFooter>
    </Card>
  )
}

export function Avatars() {
  return (
    <div className="grid justify-items-center gap-5">
      <AvatarGroup>
        {["R", "B", "D"].map((initial) => (
          <Avatar key={initial}>
            <AvatarFallback>{initial}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+5</AvatarGroupCount>
      </AvatarGroup>
      <div className="flex items-center gap-3">
        <Avatar size="sm">
          <AvatarFallback>RA</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>BS</AvatarFallback>
          <AvatarBadge className="bg-success" role="img" aria-label="Sedang aktif" />
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>DW</AvatarFallback>
          <AvatarBadge role="img" aria-label="Terverifikasi">
            <CheckIcon weight="bold" />
          </AvatarBadge>
        </Avatar>
      </div>
    </div>
  )
}

const services = [
  { name: "Pembayaran", note: "Kartu dan QRIS", Icon: CreditCardIcon },
  { name: "Pengiriman", note: "Lacak paket", Icon: TruckIcon },
  { name: "Obrolan", note: "Balas pelanggan", Icon: ChatCircleIcon },
]

export function Items() {
  const [on, setOn] = useState(["Pembayaran"])

  return (
    <ItemGroup className="w-full max-w-80 gap-2.5">
      {services.map(({ name, note, Icon }) => (
        <Item key={name} variant="outline" size="sm" role="listitem">
          <ItemMedia variant="icon">
            <Icon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{name}</ItemTitle>
            <ItemDescription>{note}</ItemDescription>
          </ItemContent>
          <ItemActions>
            {on.includes(name) ? (
              <Button
                variant="ghost"
                size="sm"
                className="text-success-text"
                aria-label={`Putuskan ${name}`}
                onClick={() => setOn(on.filter((other) => other !== name))}
              >
                <CheckIcon data-icon="inline-start" />
                Aktif
              </Button>
            ) : (
              <Button variant="secondary" size="sm" aria-label={`Hubungkan ${name}`} onClick={() => setOn([...on, name])}>
                Hubungkan
              </Button>
            )}
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  )
}
