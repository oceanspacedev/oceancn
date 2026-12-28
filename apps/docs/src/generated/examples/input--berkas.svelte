<script lang="ts">
  import { Input } from "@oceancn/svelte/input"
  import { Label } from "@oceancn/svelte/label"
</script>

<div class="grid w-full max-w-sm gap-2">
  <Label for="logo-svelte">Logo</Label>
  <Input id="logo-svelte" type="file" />
</div>
