# Date Picker (Vue)

Kalender di dalam popover. Resep dari Popover dan Calendar.

Pasang: `npx -y oceancn@latest add popover calendar button label`

## Contoh

```vue
<script setup lang="ts">
import type { DateValue } from "@internationalized/date"
import { getLocalTimeZone } from "@internationalized/date"
import { ref, shallowRef } from "vue"
import { PhCalendarBlank } from "@phosphor-icons/vue"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const format = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" })
const open = ref(false)
const date = shallowRef<DateValue>()
</script>

<template>
  <div class="grid w-full max-w-xs gap-2">
    <Label for="jatuh-tempo">Jatuh tempo</Label>
    <Popover v-model:open="open">
      <PopoverTrigger as-child>
        <Button id="jatuh-tempo" variant="secondary" class="justify-between font-normal">
          <template v-if="date">{{ format.format(date.toDate(getLocalTimeZone())) }}</template>
          <span v-else class="text-muted-foreground">Pilih tanggal</span>
          <PhCalendarBlank data-icon="inline-end" />
        </Button>
      </PopoverTrigger>
      <PopoverContent class="w-auto p-0" align="start">
        <Calendar
          v-model="date"
          locale="id-ID"
          weekday-format="short"
          :week-starts-on="1"
          @update:model-value="open = false"
        />
      </PopoverContent>
    </Popover>
  </div>
</template>
```
