<script setup lang="ts">
import type { DateRange } from "reka-ui"
import { CalendarDate } from "@internationalized/date"
import { shallowRef } from "vue"
import { RangeCalendar } from "@oceanui/vue/range-calendar"

const range = shallowRef<DateRange>({ start: new CalendarDate(2026, 1, 12), end: new CalendarDate(2026, 1, 20) })
</script>

<template>
  <RangeCalendar
    v-model="range"
    :number-of-months="2"
    weekday-format="short"
    :week-starts-on="1"
    locale="id-ID"
    class="border-border rounded-lg border"
  />
</template>
