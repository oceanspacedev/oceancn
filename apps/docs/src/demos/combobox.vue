<script setup lang="ts">
import { ComboboxInput as ComboboxTextInput } from "reka-ui"
import { ref } from "vue"
import { PhCheck } from "@phosphor-icons/vue"
import {
  Combobox,
  ComboboxAnchor,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxViewport,
} from "@oceanui/vue/combobox"
import { Label } from "@oceanui/vue/label"
import {
  TagsInput,
  TagsInputInput,
  TagsInputItem,
  TagsInputItemDelete,
  TagsInputItemText,
} from "@oceanui/vue/tags-input"

const cities = ["Bandung", "Denpasar", "Jakarta", "Makassar", "Medan", "Surabaya", "Yogyakarta"]
const city = ref<string>()
const branches = ref(["Jakarta", "Medan"])
</script>

<template>
  <div class="grid w-full max-w-xs gap-5">
    <div class="grid gap-2">
      <Label for="kota-vue">Kota pengiriman</Label>
      <Combobox v-model="city">
        <ComboboxAnchor>
          <ComboboxInput id="kota-vue" placeholder="Cari kota" />
        </ComboboxAnchor>
        <ComboboxList>
          <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
          <ComboboxViewport>
            <ComboboxItem v-for="name in cities" :key="name" :value="name">
              {{ name }}
              <ComboboxItemIndicator>
                <PhCheck />
              </ComboboxItemIndicator>
            </ComboboxItem>
          </ComboboxViewport>
        </ComboboxList>
      </Combobox>
    </div>
    <div class="grid gap-2">
      <Label for="cabang-vue">Cabang</Label>
      <Combobox v-model="branches" multiple>
        <ComboboxAnchor as-child>
          <TagsInput v-model="branches">
            <TagsInputItem v-for="name in branches" :key="name" :value="name">
              <TagsInputItemText />
              <TagsInputItemDelete />
            </TagsInputItem>
            <ComboboxTextInput as-child>
              <TagsInputInput id="cabang-vue" placeholder="Tambah cabang" @keydown.enter.prevent />
            </ComboboxTextInput>
          </TagsInput>
        </ComboboxAnchor>
        <ComboboxList>
          <ComboboxEmpty>Kota tidak ditemukan.</ComboboxEmpty>
          <ComboboxViewport>
            <ComboboxItem v-for="name in cities" :key="name" :value="name">
              {{ name }}
              <ComboboxItemIndicator>
                <PhCheck />
              </ComboboxItemIndicator>
            </ComboboxItem>
          </ComboboxViewport>
        </ComboboxList>
      </Combobox>
    </div>
  </div>
</template>
