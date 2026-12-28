<script setup lang="ts">
import { Field, FieldDescription, FieldLabel } from "@oceanui/vue/field"
import { Input } from "@oceanui/vue/input"
</script>

<template>
  <Field class="w-full max-w-sm">
    <FieldLabel for="nama-toko-vue">Nama toko</FieldLabel>
    <Input id="nama-toko-vue" placeholder="Toko Laut" />
    <FieldDescription>Terlihat di faktur pelanggan.</FieldDescription>
  </Field>
</template>
