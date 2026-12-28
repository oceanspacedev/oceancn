<script setup lang="ts">
import { Button } from "@oceancn/vue/button"
import { Kbd, KbdGroup } from "@oceancn/vue/kbd"
</script>

<template>
  <div class="grid gap-3 text-sm">
    <p>
      Tekan <Kbd>Esc</Kbd> untuk menutup.
    </p>
    <p class="flex items-center gap-2">
      Buka pencarian
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
    <Button variant="secondary">
      Simpan
      <Kbd>⌘S</Kbd>
    </Button>
  </div>
</template>
