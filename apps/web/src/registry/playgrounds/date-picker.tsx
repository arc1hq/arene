import { useState } from "react"
import { Calendar } from "@ui/base/calendar"
import { DatePicker, DatePickerContent, DatePickerTrigger } from "@ui/base/date-picker"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./date-picker.controls"

export default function DatePickerPlayground(props: PlaygroundValues<typeof controls>) {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState<Date>()
  return (
    <DatePicker open={open} onOpenChange={setOpen}>
      <DatePickerTrigger aria-label="Date" {...props}>
        {date?.toLocaleDateString("en-US", { dateStyle: "long" })}
      </DatePickerTrigger>
      <DatePickerContent>
        <Calendar
          mode="single"
          selected={date}
          onSelect={(next) => {
            setDate(next)
            setOpen(false)
          }}
        />
      </DatePickerContent>
    </DatePicker>
  )
}
