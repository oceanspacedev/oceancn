<script lang="ts">
  import { CalendarDate } from "@internationalized/date"
  import { RangeCalendar } from "@oceanui/svelte/range-calendar"

  let range = $state({ start: new CalendarDate(2026, 1, 12), end: new CalendarDate(2026, 1, 20) })
</script>

<RangeCalendar
  bind:value={range}
  numberOfMonths={2}
  weekStartsOn={1}
  locale="id-ID"
  class="border-border rounded-lg border"
/>
