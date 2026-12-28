<script setup lang="ts">
import { Field, FieldContent, FieldDescription, FieldLabel } from "@oceanui/vue/field"
import { Switch } from "@oceanui/vue/switch"
</script>

<template>
  <Field orientation="horizontal" class="w-full max-w-sm">
    <FieldContent>
      <FieldLabel for="laporan-vue">Laporan mingguan</FieldLabel>
      <FieldDescription>Dikirim setiap Senin pagi.</FieldDescription>
    </FieldContent>
    <Switch id="laporan-vue" :default-value="true" />
  </Field>
</template>
