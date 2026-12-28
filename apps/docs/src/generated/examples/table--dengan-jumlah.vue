<script setup lang="ts">
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@oceancn/vue/table"
</script>

<template>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Barang</TableHead>
        <TableHead class="text-right">Harga</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>Kopi susu</TableCell>
        <TableCell class="text-right tabular-nums">Rp 22.000</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Roti bakar</TableCell>
        <TableCell class="text-right tabular-nums">Rp 18.000</TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell>Jumlah</TableCell>
        <TableCell class="text-right tabular-nums">Rp 40.000</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
</template>
