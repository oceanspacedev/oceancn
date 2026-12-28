import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@oceancn/react/table"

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
