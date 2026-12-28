<script setup lang="ts">
import { ref } from "vue"
import { Label } from "@oceanui/vue/label"
import { PinInput, PinInputGroup, PinInputSlot } from "@oceanui/vue/pin-input"

const pin = ref<string[]>([])
</script>

<template>
  <div class="grid gap-2">
    <Label for="pin-vue">PIN transaksi</Label>
    <PinInput id="pin-vue" v-model="pin" placeholder="○" mask>
      <PinInputGroup>
        <PinInputSlot v-for="(_, index) in 6" :key="index" :index="index" />
      </PinInputGroup>
    </PinInput>
  </div>
</template>
