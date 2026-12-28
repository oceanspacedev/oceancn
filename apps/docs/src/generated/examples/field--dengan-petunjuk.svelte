<script lang="ts">
  import { Field, FieldDescription, FieldLabel } from "@oceancn/svelte/field"
  import { Input } from "@oceancn/svelte/input"
</script>

<Field class="w-full max-w-sm">
  <FieldLabel for="nama-toko-svelte">Nama toko</FieldLabel>
  <Input id="nama-toko-svelte" placeholder="Toko Laut" />
  <FieldDescription>Terlihat di faktur pelanggan.</FieldDescription>
</Field>
