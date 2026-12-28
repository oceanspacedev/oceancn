<script setup lang="ts">
import { PhCopy, PhPencilSimple, PhTrash } from "@phosphor-icons/vue"
import { Button } from "@oceancn/vue/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@oceancn/vue/dropdown-menu"
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child><Button variant="secondary">Tindakan</Button></DropdownMenuTrigger>
    <DropdownMenuContent class="w-52" align="start">
      <DropdownMenuGroup>
        <DropdownMenuLabel>Proyek</DropdownMenuLabel>
        <DropdownMenuItem>
          <PhPencilSimple />
          Ganti nama
          <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <PhCopy />
          Duplikat
          <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem variant="destructive">
        <PhTrash />
        Hapus
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
