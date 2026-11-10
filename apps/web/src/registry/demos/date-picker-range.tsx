"use client"

import { useState } from "react"
import { Calendar, type DateRange } from "@ui/base/calendar"
import { DatePicker, DatePickerContent, DatePickerTrigger } from "@ui/base/date-picker"

const format = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" })

export default function DatePickerRange() {
  const [range, setRange] = useState<DateRange>()
  return (
    <DatePicker>
      <DatePickerTrigger aria-label="Dates" placeholder="Pick a range">
        {range?.from && range.to && format.formatRange(range.from, range.to)}
      </DatePickerTrigger>
      <DatePickerContent>
        <Calendar
          mode="range"
          numberOfMonths={2}
          defaultMonth={range?.from}
          selected={range}
          onSelect={setRange}
        />
      </DatePickerContent>
    </DatePicker>
  )
}
