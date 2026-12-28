<script setup lang="ts">
import { Checkbox } from "@oceancn/vue/checkbox"
import { Field, FieldContent, FieldDescription, FieldLabel } from "@oceancn/vue/field"
</script>

<template>
  <Field orientation="horizontal" class="w-full max-w-sm">
    <Checkbox id="syarat-vue" :default-value="true" />
    <FieldContent>
      <FieldLabel for="syarat-vue">Setujui syarat layanan</FieldLabel>
      <FieldDescription>Anda bisa menutup akun kapan saja.</FieldDescription>
    </FieldContent>
  </Field>
</template>
