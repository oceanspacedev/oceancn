# Data Table (Svelte)

Tabel dengan pencarian, pengurutan, pilihan baris dan halaman.

Pasang: `npx -y oceancn@latest add data-table`

```ts
import { DataTable } from "@/components/ui/data-table"
```

## Contoh

```svelte
<script lang="ts">
  import { Badge } from "@/components/ui/badge"
  import { Button } from "@/components/ui/button"
  import { DataTable, createDataTableColumnHelper, renderSnippet } from "@/components/ui/data-table"

  type Invoice = { id: string; customer: string; status: string; due: Date; total: number }

  const customers = ["Bumi Raya", "Cahaya Abadi", "Dua Samudra", "Elang Jaya", "Fajar Utama"]
  const statuses = ["Lunas", "Tertunda", "Terlambat"]
  const invoices: Invoice[] = Array.from({ length: 48 }, (_, i) => ({
    id: `INV-${String(i + 1).padStart(3, "0")}`,
    customer: customers[(i * 7) % 5],
    status: statuses[(i * 5) % 3],
    due: new Date(Date.UTC(2026, 0, 5 + i * 3)),
    total: 750_000 + ((i * 37) % 48) * 125_000,
  }))

  const tint: Record<string, string> = {
    Lunas: "bg-success-tint text-success-text",
    Tertunda: "bg-warning-tint text-warning-text",
    Terlambat: "bg-destructive-tint text-destructive-text",
  }
  const date = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeZone: "UTC" })
  const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })

  const helper = createDataTableColumnHelper<Invoice>()
  const columns = helper.columns([
    helper.accessor("id", { header: "Faktur" }),
    helper.accessor("customer", { header: "Pelanggan" }),
    helper.accessor("status", {
      header: "Status",
      cell: ({ getValue }) => renderSnippet(statusCell, getValue()),
    }),
    helper.accessor("due", { header: "Jatuh tempo", cell: ({ getValue }) => date.format(getValue()) }),
    helper.accessor("total", {
      header: "Total",
      meta: { align: "end" },
      cell: ({ getValue }) => rupiah.format(getValue()),
    }),
  ])

  const labels = {
    search: "Cari faktur",
    columns: "Kolom",
    empty: "Belum ada faktur.",
    noResults: "Tidak ada faktur yang cocok.",
    clearSearch: "Hapus pencarian",
    loading: "Memuat",
    selectAll: "Pilih semua baris di halaman ini",
    selectRow: "Pilih baris",
    selected: (count: number, total: number) => `${count} dari ${total} dipilih`,
    range: (from: number, to: number, total: number) => `${from}–${to} dari ${total}`,
    rowsPerPage: "Baris per halaman",
    pagination: "Halaman tabel",
    page: (page: number, pages: number) => `Halaman ${page} dari ${pages}`,
    firstPage: "Halaman pertama",
    previousPage: "Halaman sebelumnya",
    nextPage: "Halaman berikutnya",
    lastPage: "Halaman terakhir",
  }
</script>

{#snippet statusCell(status: string)}
  <Badge class={tint[status]}>{status}</Badge>
{/snippet}

<DataTable
  caption="Daftar faktur"
  {columns}
  data={invoices}
  getRowId={(invoice) => invoice.id}
  {labels}
  pageSize={5}
  pageSizeOptions={[5, 10, 25]}
  selectable
>
  {#snippet toolbar({ selected })}
    {#if selected.length}
      <Button variant="secondary">Kirim pengingat</Button>
    {/if}
  {/snippet}
</DataTable>
```
