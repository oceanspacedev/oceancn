<script lang="ts">
  import TextAlignCenterIcon from "phosphor-svelte/lib/TextAlignCenterIcon"
  import TextAlignLeftIcon from "phosphor-svelte/lib/TextAlignLeftIcon"
  import TextAlignRightIcon from "phosphor-svelte/lib/TextAlignRightIcon"
  import { ToggleGroup, ToggleGroupItem } from "@oceanui/svelte/toggle-group"
</script>

<ToggleGroup variant="outline" value="kiri">
  <ToggleGroupItem value="kiri" aria-label="Rata kiri">
    <TextAlignLeftIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="tengah" aria-label="Rata tengah">
    <TextAlignCenterIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="kanan" aria-label="Rata kanan">
    <TextAlignRightIcon />
  </ToggleGroupItem>
</ToggleGroup>
