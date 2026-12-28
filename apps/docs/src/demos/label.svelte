<script lang="ts">
  import { Checkbox } from "@oceancn/svelte/checkbox"
  import { Input } from "@oceancn/svelte/input"
  import { Label } from "@oceancn/svelte/label"
</script>

<div class="grid w-full max-w-xs gap-4">
  <div class="grid gap-2">
    <Label for="label-email-svelte">Email</Label>
    <Input id="label-email-svelte" type="email" placeholder="nama@contoh.com" />
  </div>
  <Label>
    <Checkbox />
    Ingat saya di perangkat ini
  </Label>
</div>
