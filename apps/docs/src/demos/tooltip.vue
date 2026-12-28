<script setup lang="ts">
import { Button } from "@oceanui/vue/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@oceanui/vue/tooltip"
</script>

<template>
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger as-child><Button variant="secondary">Arahkan kursor</Button></TooltipTrigger>
      <TooltipContent>Terakhir disimpan 2 menit lalu</TooltipContent>
    </Tooltip>
  </TooltipProvider>
</template>
