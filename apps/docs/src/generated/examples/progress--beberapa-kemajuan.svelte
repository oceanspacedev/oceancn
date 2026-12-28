<script lang="ts">
  import { Progress } from "@oceanui/svelte/progress"
</script>

<div class="grid w-full max-w-sm gap-4">
  <Progress value={25} aria-label="Foto terunggah" />
  <Progress value={100} aria-label="Dokumen terunggah" />
</div>
