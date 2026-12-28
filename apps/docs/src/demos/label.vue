<script setup lang="ts">
import { Checkbox } from "@oceanui/vue/checkbox"
import { Input } from "@oceanui/vue/input"
import { Label } from "@oceanui/vue/label"
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <div class="grid gap-2">
      <Label for="label-email-vue">Email</Label>
      <Input id="label-email-vue" type="email" placeholder="nama@contoh.com" />
    </div>
    <Label>
      <Checkbox />
      Ingat saya di perangkat ini
    </Label>
  </div>
</template>
