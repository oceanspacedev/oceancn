<script setup lang="ts">
import { Label } from "@oceanui/vue/label"
import {
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@oceanui/vue/number-field"
</script>

<template>
  <NumberField id="jumlah-vue" :default-value="2" :min="1" :max="20" class="w-40">
    <Label for="jumlah-vue">Jumlah kursi</Label>
    <NumberFieldContent>
      <NumberFieldDecrement />
      <NumberFieldInput />
      <NumberFieldIncrement />
    </NumberFieldContent>
  </NumberField>
</template>
