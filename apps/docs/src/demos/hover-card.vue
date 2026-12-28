<script setup lang="ts">
import { Avatar, AvatarFallback } from "@oceanui/vue/avatar"
import { Button } from "@oceanui/vue/button"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@oceanui/vue/hover-card"
</script>

<template>
  <HoverCard :open-delay="100">
    <HoverCardTrigger as-child>
      <Button variant="link">Rina Ayu</Button>
    </HoverCardTrigger>
    <HoverCardContent class="flex w-72 gap-3">
      <Avatar>
        <AvatarFallback>RA</AvatarFallback>
      </Avatar>
      <div class="grid gap-1">
        <p class="font-medium">Rina Ayu</p>
        <p class="text-muted-foreground">Desainer produk di tim Pembayaran.</p>
        <p class="text-muted-foreground text-xs">Bergabung Maret 2024</p>
      </div>
    </HoverCardContent>
  </HoverCard>
</template>
