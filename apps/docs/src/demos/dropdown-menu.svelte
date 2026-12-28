<script lang="ts">
  import CopyIcon from "phosphor-svelte/lib/CopyIcon"
  import PencilSimpleIcon from "phosphor-svelte/lib/PencilSimpleIcon"
  import TrashIcon from "phosphor-svelte/lib/TrashIcon"
  import { buttonVariants } from "@oceanui/svelte/button"
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
  } from "@oceanui/svelte/dropdown-menu"
</script>

<DropdownMenu>
  <DropdownMenuTrigger class={buttonVariants({ variant: "secondary" })}>Tindakan</DropdownMenuTrigger>
  <DropdownMenuContent class="w-52" align="start">
    <DropdownMenuGroup>
      <DropdownMenuLabel>Proyek</DropdownMenuLabel>
      <DropdownMenuItem>
        <PencilSimpleIcon />
        Ganti nama
        <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <CopyIcon />
        Duplikat
        <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">
      <TrashIcon />
      Hapus
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
