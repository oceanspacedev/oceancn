# Date Picker (Svelte)

Kalender di dalam popover. Resep dari Popover dan Calendar.

Pasang: `npx -y oceancn@latest add popover calendar button label`

## Contoh

```svelte
<script lang="ts">
  import { getLocalTimeZone, type DateValue } from "@internationalized/date"
  import CalendarBlankIcon from "phosphor-svelte/lib/CalendarBlankIcon"
  import { buttonVariants } from "@/components/ui/button"
  import { Calendar } from "@/components/ui/calendar"
  import { Label } from "@/components/ui/label"
  import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

  const format = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" })
  let open = $state(false)
  let date = $state<DateValue>()
</script>

<div class="grid w-full max-w-xs gap-2">
  <Label for="jatuh-tempo">Jatuh tempo</Label>
  <Popover bind:open>
    <PopoverTrigger
      id="jatuh-tempo"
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
```
