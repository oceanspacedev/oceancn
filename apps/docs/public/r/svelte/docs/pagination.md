# Pagination (Svelte)

Berpindah halaman dalam daftar yang panjang.

Pasang: `npx -y oceancn@latest add pagination`

```ts
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
```

## Contoh

```svelte
<script lang="ts">
  import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  } from "@/components/ui/pagination"
</script>

<Pagination count={100} perPage={10} siblingCount={1} page={5}>
  {#snippet children({ pages, currentPage })}
    <PaginationContent>
      <PaginationItem>
        <PaginationPrevious />
      </PaginationItem>
      {#each pages as page (page.key)}
        <PaginationItem>
          {#if page.type === "ellipsis"}
            <PaginationEllipsis />
          {:else}
            <PaginationLink {page} isActive={currentPage === page.value}>{page.value}</PaginationLink>
          {/if}
        </PaginationItem>
      {/each}
      <PaginationItem>
        <PaginationNext />
      </PaginationItem>
    </PaginationContent>
  {/snippet}
</Pagination>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| PaginationPrevious | `text` | `string` | `Previous` |  |
| PaginationNext | `text` | `string` | `Next` |  |
