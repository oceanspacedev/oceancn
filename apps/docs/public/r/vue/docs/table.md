# Table (Vue)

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

```vue
<script setup lang="ts">
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
</script>

<template>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Faktur</TableHead>
        <TableHead>Status</TableHead>
        <TableHead class="text-right">Jumlah</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>INV-0012</TableCell>
        <TableCell><Badge class="bg-success-tint text-success-text">Lunas</Badge></TableCell>
        <TableCell class="text-right tabular-nums">Rp 450.000</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>INV-0013</TableCell>
        <TableCell><Badge class="bg-warning-tint text-warning-text">Tertunda</Badge></TableCell>
        <TableCell class="text-right tabular-nums">Rp 1.200.000</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>INV-0014</TableCell>
        <TableCell><Badge variant="destructive">Gagal</Badge></TableCell>
        <TableCell class="text-right tabular-nums">Rp 320.000</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</template>
```

### Dengan jumlah

```vue
<script setup lang="ts">
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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
```
