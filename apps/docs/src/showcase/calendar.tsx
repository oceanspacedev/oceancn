import { useState } from "react"
import type { DateRange } from "react-day-picker"
import { id } from "react-day-picker/locale"
import { Calendar } from "@oceanui/react/calendar"

export function Stay() {
  const [range, setRange] = useState<DateRange | undefined>({ from: new Date(2026, 0, 13), to: new Date(2026, 0, 21) })

  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
      defaultMonth={new Date(2026, 0)}
      disabled={{ before: new Date(2026, 0, 6) }}
      locale={id}
      className="border-border rounded-lg border"
    />
  )
}
