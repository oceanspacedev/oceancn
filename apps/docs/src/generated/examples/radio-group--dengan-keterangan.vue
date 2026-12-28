<script setup lang="ts">
import { Field, FieldContent, FieldDescription, FieldLabel } from "@oceanui/vue/field"
import { RadioGroup, RadioGroupItem } from "@oceanui/vue/radio-group"
</script>

<template>
  <RadioGroup default-value="reguler" class="w-full max-w-sm">
    <Field orientation="horizontal">
      <RadioGroupItem value="reguler" id="reguler-vue" />
      <FieldContent>
        <FieldLabel for="reguler-vue">Reguler</FieldLabel>
        <FieldDescription>Tiba dalam 3 sampai 5 hari.</FieldDescription>
      </FieldContent>
    </Field>
    <Field orientation="horizontal">
      <RadioGroupItem value="kilat" id="kilat-vue" />
      <FieldContent>
        <FieldLabel for="kilat-vue">Kilat</FieldLabel>
        <FieldDescription>Tiba besok, tambah Rp 15.000.</FieldDescription>
      </FieldContent>
    </Field>
  </RadioGroup>
</template>
