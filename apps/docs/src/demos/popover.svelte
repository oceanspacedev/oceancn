<script lang="ts">
  import { buttonVariants } from "@oceancn/svelte/button"
  import { Input } from "@oceancn/svelte/input"
  import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
  } from "@oceancn/svelte/popover"
</script>

<Popover>
  <PopoverTrigger class={buttonVariants({ variant: "secondary" })}>Bagikan</PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Bagikan laporan</PopoverTitle>
      <PopoverDescription>Siapa pun yang punya tautan bisa melihatnya.</PopoverDescription>
    </PopoverHeader>
    <Input aria-label="Tautan" readonly value="contoh.com/r/8f2k" />
  </PopoverContent>
</Popover>
