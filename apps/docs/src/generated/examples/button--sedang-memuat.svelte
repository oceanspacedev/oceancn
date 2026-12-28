<script lang="ts">
  import { Button } from "@oceanui/svelte/button"
  import { Spinner } from "@oceanui/svelte/spinner"
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button disabled>
    <Spinner data-icon="inline-start" />
    Menyimpan
  </Button>
  <Button variant="secondary" disabled>Nonaktif</Button>
</div>
