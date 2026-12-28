import { useState } from "react"
import { id } from "react-day-picker/locale"
import { Calendar } from "@oceancn/react/calendar"

export default function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 0, 15))

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      defaultMonth={date}
      captionLayout="dropdown"
      startMonth={new Date(2020, 0)}
      endMonth={new Date(2030, 11)}
      locale={id}
      className="border-border rounded-lg border"
    />
  )
}
