"use client"

import { useState } from "react"
import { Calendar } from "@ui/base/calendar"

export default function CalendarDropdown() {
  const [date, setDate] = useState<Date | undefined>(new Date(2025, 5, 12))
  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      startMonth={new Date(1950, 0)}
      endMonth={new Date(2030, 11)}
      defaultMonth={date}
      selected={date}
      onSelect={setDate}
    />
  )
}
