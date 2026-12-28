<script setup lang="ts">
import { ref } from "vue"
import { PhCheck } from "@phosphor-icons/vue"
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@oceanui/vue/stepper"

const steps = [
  { step: 1, title: "Akun", description: "Nama dan email" },
  { step: 2, title: "Usaha", description: "Alamat dan NPWP" },
  { step: 3, title: "Rekening", description: "Tujuan pencairan" },
]
const current = ref(2)
</script>

<template>
  <Stepper v-model="current" class="flex w-full max-w-lg items-start gap-2">
    <StepperItem
      v-for="item in steps"
      :key="item.step"
      v-slot="{ state }"
      :step="item.step"
      class="relative flex w-full flex-col items-center"
    >
      <StepperTrigger>
        <StepperIndicator>
          <PhCheck v-if="state === 'completed'" />
          <span v-else>{{ item.step }}</span>
        </StepperIndicator>
        <StepperTitle>{{ item.title }}</StepperTitle>
        <StepperDescription>{{ item.description }}</StepperDescription>
      </StepperTrigger>
      <StepperSeparator
        v-if="item.step < steps.length"
        class="absolute top-5 right-[calc(-50%+1.5rem)] left-[calc(50%+1.5rem)] h-0.5 rounded-full"
      />
    </StepperItem>
  </Stepper>
</template>
