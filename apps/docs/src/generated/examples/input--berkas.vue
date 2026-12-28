<script setup lang="ts">
import { Input } from "@oceancn/vue/input"
import { Label } from "@oceancn/vue/label"
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <Label for="logo-vue">Logo</Label>
    <Input id="logo-vue" type="file" />
  </div>
</template>
