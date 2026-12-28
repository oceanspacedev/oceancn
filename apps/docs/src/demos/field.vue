<script setup lang="ts">
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@oceanui/vue/field"
import { Input } from "@oceanui/vue/input"
</script>

<template>
  <FieldGroup class="w-full max-w-sm">
    <Field>
      <FieldLabel for="surel-vue">Email</FieldLabel>
      <Input id="surel-vue" type="email" placeholder="nama@contoh.com" />
      <FieldDescription>Dipakai untuk masuk dan menerima tagihan.</FieldDescription>
    </Field>
    <Field data-invalid="true">
      <FieldLabel for="sandi-vue">Kata sandi</FieldLabel>
      <Input id="sandi-vue" type="password" aria-invalid="true" default-value="12345" />
      <FieldError>Gunakan minimal 12 karakter.</FieldError>
    </Field>
  </FieldGroup>
</template>
