<script setup lang="ts">
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@oceancn/vue/avatar"
</script>

<template>
  <AvatarGroup>
    <Avatar>
      <AvatarFallback>RA</AvatarFallback>
    </Avatar>
    <Avatar>
      <AvatarFallback>BS</AvatarFallback>
    </Avatar>
    <Avatar>
      <AvatarFallback>DW</AvatarFallback>
    </Avatar>
    <AvatarGroupCount>+5</AvatarGroupCount>
  </AvatarGroup>
</template>
