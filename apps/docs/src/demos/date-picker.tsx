import { useState } from "react"
import { id } from "react-day-picker/locale"
import { CalendarBlankIcon } from "@phosphor-icons/react"
import { Button } from "@oceanui/react/button"
import { Calendar } from "@oceanui/react/calendar"
import { Label } from "@oceanui/react/label"
import { Popover, PopoverContent, PopoverTrigger } from "@oceanui/react/popover"

const format = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" })

export default function DatePickerDemo() {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState<Date>()

  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="jatuh-tempo-react">Jatuh tempo</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id="jatuh-tempo-react"
          render={<Button variant="secondary" className="justify-between font-normal" />}
        >
          {date ? format.format(date) : <span className="text-muted-foreground">Pilih tanggal</span>}
          <CalendarBlankIcon data-icon="inline-end" />
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(value) => {
              setDate(value)
              setOpen(false)
            }}
            defaultMonth={date}
            locale={id}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
