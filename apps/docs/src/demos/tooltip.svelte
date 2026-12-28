<script lang="ts">
  import { buttonVariants } from "@oceanui/svelte/button"
  import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@oceanui/svelte/tooltip"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger class={buttonVariants({ variant: "secondary" })}>Arahkan kursor</TooltipTrigger>
    <TooltipContent>Terakhir disimpan 2 menit lalu</TooltipContent>
  </Tooltip>
</TooltipProvider>
