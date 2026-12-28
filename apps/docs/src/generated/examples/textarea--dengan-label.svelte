<script lang="ts">
  import { Label } from "@oceanui/svelte/label"
  import { Textarea } from "@oceanui/svelte/textarea"
</script>

<div class="grid w-full max-w-sm gap-2">
  <Label for="catatan-svelte">Catatan</Label>
  <Textarea id="catatan-svelte" placeholder="Tulis catatan untuk kurir" />
</div>
