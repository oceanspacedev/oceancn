<script lang="ts">
  import { Checkbox } from "@oceanui/svelte/checkbox"
  import { Field, FieldContent, FieldDescription, FieldLabel } from "@oceanui/svelte/field"
</script>

<Field orientation="horizontal" class="w-full max-w-sm">
  <Checkbox id="syarat-svelte" checked />
  <FieldContent>
    <FieldLabel for="syarat-svelte">Setujui syarat layanan</FieldLabel>
    <FieldDescription>Anda bisa menutup akun kapan saja.</FieldDescription>
  </FieldContent>
</Field>
