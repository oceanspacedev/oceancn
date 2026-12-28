<script setup lang="ts">
import { Button } from "@oceancn/vue/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@oceancn/vue/tooltip"
</script>

<template>
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger as-child><Button variant="secondary">Arahkan kursor</Button></TooltipTrigger>
      <TooltipContent>Terakhir disimpan 2 menit lalu</TooltipContent>
    </Tooltip>
  </TooltipProvider>
</template>
