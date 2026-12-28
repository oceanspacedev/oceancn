<script setup lang="ts">
import { Label } from "@oceanui/vue/label"
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@oceanui/vue/native-select"
</script>

<template>
  <div class="grid w-full max-w-xs gap-2">
    <Label for="zona-vue">Zona waktu</Label>
    <NativeSelect id="zona-vue" class="w-full" default-value="wib">
      <NativeSelectOptGroup label="Indonesia">
        <NativeSelectOption value="wib">WIB, Jakarta</NativeSelectOption>
        <NativeSelectOption value="wita">WITA, Makassar</NativeSelectOption>
        <NativeSelectOption value="wit">WIT, Jayapura</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Lainnya">
        <NativeSelectOption value="sgt">Singapura</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  </div>
</template>
