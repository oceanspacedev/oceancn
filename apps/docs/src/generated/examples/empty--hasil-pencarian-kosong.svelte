<script lang="ts">
  import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon"
  import { Button } from "@oceanui/svelte/button"
  import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
  } from "@oceanui/svelte/empty"
</script>

<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon">
      <MagnifyingGlassIcon />
    </EmptyMedia>
    <EmptyTitle>Tidak ada yang cocok</EmptyTitle>
    <EmptyDescription>Coba kata lain, atau hapus filternya.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button variant="secondary">Hapus filter</Button>
  </EmptyContent>
</Empty>
