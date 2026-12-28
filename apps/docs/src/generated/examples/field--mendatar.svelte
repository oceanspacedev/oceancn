<script lang="ts">
  import { Field, FieldContent, FieldDescription, FieldLabel } from "@oceancn/svelte/field"
  import { Switch } from "@oceancn/svelte/switch"
</script>

<Field orientation="horizontal" class="w-full max-w-sm">
  <FieldContent>
    <FieldLabel for="laporan-svelte">Laporan mingguan</FieldLabel>
    <FieldDescription>Dikirim setiap Senin pagi.</FieldDescription>
  </FieldContent>
  <Switch id="laporan-svelte" checked />
</Field>
