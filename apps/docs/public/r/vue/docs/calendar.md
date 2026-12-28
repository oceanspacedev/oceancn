# Calendar (Vue)

Memilih tanggal dari kalender bulanan.

Pasang: `npx -y oceancn@latest add calendar`

```ts
import { Calendar } from "@/components/ui/calendar"
```

## Contoh

```vue
<script setup lang="ts">
import type { DateValue } from "@internationalized/date"
import { CalendarDate } from "@internationalized/date"
import { shallowRef } from "vue"
import { Calendar } from "@/components/ui/calendar"

const date = shallowRef<DateValue | undefined>(new CalendarDate(2026, 1, 15))
</script>

<template>
  <Calendar
    v-model="date"
    layout="month-and-year"
    :min-value="new CalendarDate(2020, 1, 1)"
    :max-value="new CalendarDate(2030, 12, 31)"
    locale="id-ID"
    weekday-format="short"
    :week-starts-on="1"
    class="border-border rounded-lg border"
  />
</template>
```
