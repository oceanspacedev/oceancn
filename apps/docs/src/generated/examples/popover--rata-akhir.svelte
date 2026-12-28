<script lang="ts">
  import { buttonVariants } from "@oceanui/svelte/button"
  import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
  } from "@oceanui/svelte/popover"
</script>

<Popover>
  <PopoverTrigger class={buttonVariants({ variant: "secondary" })}>Tentang angka ini</PopoverTrigger>
  <PopoverContent align="end" class="w-64">
    <PopoverHeader>
      <PopoverTitle>Pendapatan bersih</PopoverTitle>
      <PopoverDescription>Sudah dikurangi pengembalian dana dan biaya bank.</PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>
