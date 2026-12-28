<script lang="ts">
  import { Field, FieldContent, FieldDescription, FieldLabel } from "@oceancn/svelte/field"
  import { RadioGroup, RadioGroupItem } from "@oceancn/svelte/radio-group"
</script>

<RadioGroup value="reguler" class="w-full max-w-sm">
  <Field orientation="horizontal">
    <RadioGroupItem value="reguler" id="reguler-svelte" />
    <FieldContent>
      <FieldLabel for="reguler-svelte">Reguler</FieldLabel>
      <FieldDescription>Tiba dalam 3 sampai 5 hari.</FieldDescription>
    </FieldContent>
  </Field>
  <Field orientation="horizontal">
    <RadioGroupItem value="kilat" id="kilat-svelte" />
    <FieldContent>
      <FieldLabel for="kilat-svelte">Kilat</FieldLabel>
      <FieldDescription>Tiba besok, tambah Rp 15.000.</FieldDescription>
    </FieldContent>
  </Field>
</RadioGroup>
