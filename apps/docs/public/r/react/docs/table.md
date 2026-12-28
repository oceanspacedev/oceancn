# Table (React)

Data dalam baris dan kolom.

Pasang: `npx -y oceancn@latest add table`

```ts
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table"
```

## Contoh

```tsx
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function TableDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Faktur</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Jumlah</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV-0012</TableCell>
          <TableCell><Badge className="bg-success-tint text-success-text">Lunas</Badge></TableCell>
          <TableCell className="text-right tabular-nums">Rp 450.000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>INV-0013</TableCell>
          <TableCell><Badge className="bg-warning-tint text-warning-text">Tertunda</Badge></TableCell>
          <TableCell className="text-right tabular-nums">Rp 1.200.000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>INV-0014</TableCell>
          <TableCell><Badge variant="destructive">Gagal</Badge></TableCell>
          <TableCell className="text-right tabular-nums">Rp 320.000</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
```

### Dengan jumlah

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function Contoh() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Barang</TableHead>
          <TableHead className="text-right">Harga</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Kopi susu</TableCell>
          <TableCell className="text-right tabular-nums">Rp 22.000</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Roti bakar</TableCell>
          <TableCell className="text-right tabular-nums">Rp 18.000</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Jumlah</TableCell>
          <TableCell className="text-right tabular-nums">Rp 40.000</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
```
