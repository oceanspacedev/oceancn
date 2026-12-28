<script lang="ts">
  import { getLocalTimeZone, type DateValue } from "@internationalized/date"
  import CalendarBlankIcon from "phosphor-svelte/lib/CalendarBlankIcon"
  import { buttonVariants } from "@oceanui/svelte/button"
  import { Calendar } from "@oceanui/svelte/calendar"
  import { Label } from "@oceanui/svelte/label"
  import { Popover, PopoverContent, PopoverTrigger } from "@oceanui/svelte/popover"

  const format = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" })
  let open = $state(false)
  let date = $state<DateValue>()
</script>

<div class="grid w-full max-w-xs gap-2">
  <Label for="jatuh-tempo-svelte">Jatuh tempo</Label>
  <Popover bind:open>
    <PopoverTrigger
      id="jatuh-tempo-svelte"
      class={buttonVariants({ variant: "secondary", class: "justify-between font-normal" })}
    >
      {#if date}
        {format.format(date.toDate(getLocalTimeZone()))}
      {:else}
        <span class="text-muted-foreground">Pilih tanggal</span>
      {/if}
      <CalendarBlankIcon data-icon="inline-end" />
    </PopoverTrigger>
    <PopoverContent class="w-auto p-0" align="start">
      <Calendar
        type="single"
        bind:value={date}
        locale="id-ID"
        weekStartsOn={1}
        onValueChange={() => (open = false)}
      />
    </PopoverContent>
  </Popover>
</div>
