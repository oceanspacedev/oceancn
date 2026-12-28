<script lang="ts">
  import DotsThreeIcon from "phosphor-svelte/lib/DotsThreeIcon"
  import { buttonVariants } from "@oceanui/svelte/button"
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "@oceanui/svelte/dropdown-menu"
</script>

<DropdownMenu>
  <DropdownMenuTrigger class={buttonVariants({ variant: "ghost", size: "icon" })} aria-label="Opsi">
    <DotsThreeIcon />
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end" class="w-44">
    <DropdownMenuItem>Buka</DropdownMenuItem>
    <DropdownMenuItem>Bagikan</DropdownMenuItem>
    <DropdownMenuItem disabled>Pindahkan</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">Hapus</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
