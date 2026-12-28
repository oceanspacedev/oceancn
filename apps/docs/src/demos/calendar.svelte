<script lang="ts">
  import { CalendarDate, type DateValue } from "@internationalized/date"
  import { Calendar } from "@oceancn/svelte/calendar"

  let date = $state<DateValue | undefined>(new CalendarDate(2026, 1, 15))
</script>

<Calendar
  type="single"
  bind:value={date}
  captionLayout="dropdown"
  minValue={new CalendarDate(2020, 1, 1)}
  maxValue={new CalendarDate(2030, 12, 31)}
  locale="id-ID"
  weekStartsOn={1}
  class="border-border rounded-lg border"
/>
