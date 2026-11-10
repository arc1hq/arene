"use client"

import { useState } from "react"
import { Calendar } from "@ui/base/calendar"
import { DatePicker, DatePickerContent, DatePickerTrigger } from "@ui/base/date-picker"

const format = new Intl.DateTimeFormat("en-US", { dateStyle: "long" })

export default function DatePickerDemo() {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState<Date>()
  return (
    <DatePicker open={open} onOpenChange={setOpen}>
      <DatePickerTrigger aria-label="Date">{date && format.format(date)}</DatePickerTrigger>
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
