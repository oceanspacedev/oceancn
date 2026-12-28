<script lang="ts">
  import FolderOpenIcon from "phosphor-svelte/lib/FolderOpenIcon"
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
      <FolderOpenIcon />
    </EmptyMedia>
    <EmptyTitle>Belum ada proyek</EmptyTitle>
    <EmptyDescription>Buat proyek pertama untuk mulai mengundang tim.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button>Buat proyek</Button>
  </EmptyContent>
</Empty>
