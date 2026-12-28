<script lang="ts">
  import ArrowRightIcon from "phosphor-svelte/lib/ArrowRightIcon"
  import PlusIcon from "phosphor-svelte/lib/PlusIcon"
  import { Button } from "@oceanui/svelte/button"
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button>
    <PlusIcon data-icon="inline-start" />
    Proyek baru
  </Button>
  <Button variant="secondary">
    Lanjut
    <ArrowRightIcon data-icon="inline-end" />
  </Button>
</div>
