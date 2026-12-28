<script setup lang="ts">
import { Avatar, AvatarFallback } from "@oceancn/vue/avatar"
</script>

<template>
  <div class="flex items-center gap-3">
    <Avatar size="sm">
      <AvatarFallback>RA</AvatarFallback>
    </Avatar>
    <Avatar>
      <AvatarFallback>RA</AvatarFallback>
    </Avatar>
    <Avatar size="lg">
      <AvatarFallback>RA</AvatarFallback>
    </Avatar>
  </div>
</template>
