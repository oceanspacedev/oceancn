<script lang="ts">
  import PlusIcon from "phosphor-svelte/lib/PlusIcon"
  import { Button } from "@oceanui/svelte/button"
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button>Simpan</Button>
  <Button variant="secondary">
    <PlusIcon data-icon="inline-start" />
    Proyek baru
  </Button>
</div>
