import { Badge } from "@oceancn/react/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@oceancn/react/table"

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
