"use client"

import { useState } from "react"
import { Calendar } from "@ui/base/calendar"

export default function CalendarWeekNumbers() {
  const [date, setDate] = useState<Date | undefined>(new Date(2025, 5, 12))
  return (
    <Calendar
      mode="single"
      showWeekNumber
      weekStartsOn={1}
      defaultMonth={date}
      selected={date}
      onSelect={setDate}
    />
  )
}
