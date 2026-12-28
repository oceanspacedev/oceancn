<script setup lang="ts">
import { PhDownloadSimple } from "@phosphor-icons/vue"
import { Button } from "@oceancn/vue/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@oceancn/vue/tooltip"
</script>

<template>
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger as-child><Button variant="ghost" size="icon" aria-label="Unduh">
        <PhDownloadSimple />
      </Button></TooltipTrigger>
      <TooltipContent side="right">Unduh laporan</TooltipContent>
    </Tooltip>
  </TooltipProvider>
</template>
