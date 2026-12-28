<script setup lang="ts">
import { Field, FieldError, FieldLabel } from "@oceanui/vue/field"
import { Input } from "@oceanui/vue/input"
</script>

<template>
  <Field data-invalid="true" class="w-full max-w-sm">
    <FieldLabel for="telepon-vue">Nomor telepon</FieldLabel>
    <Input id="telepon-vue" aria-invalid="true" default-value="0812" />
    <FieldError>Tulis 10 sampai 13 angka.</FieldError>
  </Field>
</template>
