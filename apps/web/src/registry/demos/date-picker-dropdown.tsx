"use client"

import { useState } from "react"
import { Calendar } from "@ui/base/calendar"
import { DatePicker, DatePickerContent, DatePickerTrigger } from "@ui/base/date-picker"

const format = new Intl.DateTimeFormat("en-US", { dateStyle: "long" })

export default function DatePickerDropdown() {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState<Date>()
  return (
    <DatePicker open={open} onOpenChange={setOpen}>
      <DatePickerTrigger aria-label="Date of birth" placeholder="Date of birth">
        {date && format.format(date)}
      </DatePickerTrigger>
      <DatePickerContent>
        <Calendar
          mode="single"
          captionLayout="dropdown"
          startMonth={new Date(1920, 0)}
          endMonth={new Date()}
          defaultMonth={date ?? new Date(1995, 0)}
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
