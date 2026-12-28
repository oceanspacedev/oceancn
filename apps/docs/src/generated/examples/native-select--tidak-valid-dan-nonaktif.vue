<script setup lang="ts">
import { NativeSelect, NativeSelectOption } from "@oceancn/vue/native-select"
</script>

<template>
  <div class="grid w-full max-w-xs gap-3">
    <NativeSelect aria-label="Bank" aria-invalid="true" class="w-full">
      <NativeSelectOption value="">Pilih bank</NativeSelectOption>
      <NativeSelectOption value="bca">BCA</NativeSelectOption>
      <NativeSelectOption value="mandiri">Mandiri</NativeSelectOption>
    </NativeSelect>
    <NativeSelect aria-label="Mata uang" disabled class="w-full">
      <NativeSelectOption value="idr">Rupiah</NativeSelectOption>
    </NativeSelect>
  </div>
</template>
