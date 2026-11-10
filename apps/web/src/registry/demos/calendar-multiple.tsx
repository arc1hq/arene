"use client"

import { useState } from "react"
import { Calendar } from "@ui/base/calendar"

export default function CalendarMultiple() {
  const [dates, setDates] = useState<Date[] | undefined>([
    new Date(2025, 5, 3),
    new Date(2025, 5, 12),
    new Date(2025, 5, 13),
    new Date(2025, 5, 24),
  ])
  return (
    <Calendar
      mode="multiple"
      defaultMonth={new Date(2025, 5)}
      selected={dates}
      onSelect={setDates}
    />
  )
}
