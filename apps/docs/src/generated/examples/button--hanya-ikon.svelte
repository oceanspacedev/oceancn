<script lang="ts">
  import DotsThreeIcon from "phosphor-svelte/lib/DotsThreeIcon"
  import GearIcon from "phosphor-svelte/lib/GearIcon"
  import { Button } from "@oceanui/svelte/button"
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button variant="secondary" size="icon" aria-label="Pengaturan">
    <GearIcon />
  </Button>
  <Button variant="ghost" size="icon-sm" aria-label="Opsi lain">
    <DotsThreeIcon />
  </Button>
</div>
