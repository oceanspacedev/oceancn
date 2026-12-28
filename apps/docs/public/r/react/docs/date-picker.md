# Date Picker (React)

Kalender di dalam popover. Resep dari Popover dan Calendar.

Pasang: `npx -y oceancn@latest add popover calendar button label`

## Contoh

```tsx
import { useState } from "react"
import { id } from "react-day-picker/locale"
import { CalendarBlankIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const format = new Intl.DateTimeFormat("id-ID", { dateStyle: "long" })

export default function DatePickerDemo() {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState<Date>()

  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="jatuh-tempo">Jatuh tempo</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          id="jatuh-tempo"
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
```
