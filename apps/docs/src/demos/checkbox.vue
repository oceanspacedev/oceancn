<script setup lang="ts">
import { Checkbox } from "@oceanui/vue/checkbox"
import { Label } from "@oceanui/vue/label"
</script>

<template>
  <div class="grid gap-3">
    <Label>
      <Checkbox :default-value="true" />
      Kirim ringkasan mingguan
    </Label>
    <Label>
      <Checkbox default-value="indeterminate" />
      Kirim ke sebagian anggota
    </Label>
    <Label>
      <Checkbox />
      Kirim pemberitahuan masuk
    </Label>
    <Label>
      <Checkbox aria-invalid="true" />
      Setujui syarat layanan
    </Label>
    <Label class="opacity-50">
      <Checkbox disabled />
      Dikunci oleh admin
    </Label>
  </div>
</template>
