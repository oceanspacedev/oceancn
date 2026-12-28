<script setup lang="ts">
import { PhDotsThree } from "@phosphor-icons/vue"
import { Button } from "@oceancn/vue/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@oceancn/vue/dropdown-menu"
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child><Button variant="ghost" size="icon" aria-label="Opsi">
      <PhDotsThree />
    </Button></DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-44">
      <DropdownMenuItem>Buka</DropdownMenuItem>
      <DropdownMenuItem>Bagikan</DropdownMenuItem>
      <DropdownMenuItem disabled>Pindahkan</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive">Hapus</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
