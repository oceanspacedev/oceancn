<script lang="ts">
  import { ScrollArea } from "@oceancn/svelte/scroll-area"

  const versions = Array.from({ length: 30 }, (_, i) => `v2.${30 - i}.0`)
</script>

<ScrollArea class="border-border h-64 w-56 rounded-lg border">
  <div class="p-4">
    <h4 class="mb-2 text-sm font-medium">Riwayat versi</h4>
    {#each versions as version (version)}
      <div class="border-hairline border-t py-2 text-sm tabular-nums">{version}</div>
    {/each}
  </div>
</ScrollArea>
