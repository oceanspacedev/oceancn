<script lang="ts">
  import DownloadSimpleIcon from "phosphor-svelte/lib/DownloadSimpleIcon"
  import { buttonVariants } from "@oceancn/svelte/button"
  import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@oceancn/svelte/tooltip"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger class={buttonVariants({ variant: "ghost", size: "icon" })} aria-label="Unduh">
      <DownloadSimpleIcon />
    </TooltipTrigger>
    <TooltipContent side="right">Unduh laporan</TooltipContent>
  </Tooltip>
</TooltipProvider>
