<script setup lang="ts">
import { ref } from "vue"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@oceancn/vue/combobox"
import { Label } from "@oceancn/vue/label"

const cities = ["Bandung", "Denpasar", "Jakarta", "Makassar", "Medan", "Surabaya", "Yogyakarta"]
const city = ref<string>()
const branches = ref(["Jakarta", "Medan"])
</script>

<template>
  <div class="grid w-full max-w-xs gap-5">
    <div class="grid gap-2">
      <Label for="kota-vue">Kota pengiriman</Label>
      <Combobox v-model="city">
        <ComboboxInput id="kota-vue" placeholder="Cari kota" />
        <ComboboxContent>
          <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
          <ComboboxList>
            <ComboboxItem v-for="name in cities" :key="name" :value="name">{{ name }}</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
    <div class="grid gap-2">
      <Label for="cabang-vue">Cabang</Label>
      <Combobox v-model="branches" multiple>
        <ComboboxChips>
          <ComboboxChip v-for="name in branches" :key="name" :value="name">{{ name }}</ComboboxChip>
          <ComboboxChipsInput id="cabang-vue" placeholder="Tambah cabang" />
        </ComboboxChips>
        <ComboboxContent>
          <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
          <ComboboxList>
            <ComboboxItem v-for="name in cities" :key="name" :value="name">{{ name }}</ComboboxItem>
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  </div>
</template>
