<script lang="ts">
  import { Field, FieldError, FieldLabel } from "@oceanui/svelte/field"
  import { Input } from "@oceanui/svelte/input"
</script>

<Field data-invalid="true" class="w-full max-w-sm">
  <FieldLabel for="telepon-svelte">Nomor telepon</FieldLabel>
  <Input id="telepon-svelte" aria-invalid="true" value="0812" />
  <FieldError>Tulis 10 sampai 13 angka.</FieldError>
</Field>
