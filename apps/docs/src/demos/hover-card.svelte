<script lang="ts">
  import { Avatar, AvatarFallback } from "@oceancn/svelte/avatar"
  import { buttonVariants } from "@oceancn/svelte/button"
  import { HoverCard, HoverCardContent, HoverCardTrigger } from "@oceancn/svelte/hover-card"
</script>

<HoverCard openDelay={100}>
  <HoverCardTrigger class={buttonVariants({ variant: "link" })}>Rina Ayu</HoverCardTrigger>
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
