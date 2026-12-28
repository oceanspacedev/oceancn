<script setup lang="ts">
import { Label } from "@oceancn/vue/label"
import { RadioGroup, RadioGroupItem } from "@oceancn/vue/radio-group"
</script>

<template>
  <RadioGroup default-value="bulanan">
    <Label>
      <RadioGroupItem value="bulanan" />
      Bulanan
    </Label>
    <Label>
      <RadioGroupItem value="tahunan" />
      Tahunan
    </Label>
    <Label class="opacity-50">
      <RadioGroupItem value="khusus" disabled />
      Kontrak khusus
    </Label>
  </RadioGroup>
</template>
