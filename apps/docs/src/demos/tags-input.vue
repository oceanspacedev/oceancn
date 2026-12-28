<script setup lang="ts">
import { ref } from "vue"
import { Label } from "@oceanui/vue/label"
import {
  TagsInput,
  TagsInputInput,
  TagsInputItem,
  TagsInputItemDelete,
  TagsInputItemText,
} from "@oceanui/vue/tags-input"

const labels = ref(["Prioritas", "Grosir"])
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="label-pelanggan-vue">Label pelanggan</Label>
    <TagsInput v-model="labels">
      <TagsInputItem v-for="label in labels" :key="label" :value="label">
        <TagsInputItemText />
        <TagsInputItemDelete />
      </TagsInputItem>
      <TagsInputInput id="label-pelanggan-vue" placeholder="Tambah label" />
    </TagsInput>
  </div>
</template>
