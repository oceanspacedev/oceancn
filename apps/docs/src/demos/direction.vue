<script setup lang="ts">
import { ref } from "vue"
import { PhMagnifyingGlass } from "@phosphor-icons/vue"
import { Button } from "@oceanui/vue/button"
import { DirectionProvider } from "@oceanui/vue/direction"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@oceanui/vue/input-group"
import { Slider } from "@oceanui/vue/slider"
import { Tabs, TabsList, TabsTrigger } from "@oceanui/vue/tabs"

const direction = ref<"ltr" | "rtl">("rtl")
</script>

<template>
  <div class="grid w-full max-w-sm gap-6">
    <Button
      variant="secondary"
      class="justify-self-center"
      @click="direction = direction === 'rtl' ? 'ltr' : 'rtl'"
    >
      Balik arah
    </Button>
    <DirectionProvider :direction="direction">
      <div :dir="direction" class="grid gap-4">
        <Tabs default-value="akun">
          <TabsList>
            <TabsTrigger value="akun">الحساب</TabsTrigger>
            <TabsTrigger value="tagihan">الفواتير</TabsTrigger>
          </TabsList>
        </Tabs>
        <InputGroup>
          <InputGroupAddon>
            <PhMagnifyingGlass />
          </InputGroupAddon>
          <InputGroupInput aria-label="بحث" placeholder="بحث" />
        </InputGroup>
        <Slider aria-label="مستوى الصوت" :default-value="[30]" />
      </div>
    </DirectionProvider>
  </div>
</template>
