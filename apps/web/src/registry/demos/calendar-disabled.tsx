"use client"

import { useState } from "react"
import { Calendar } from "@ui/base/calendar"

export default function CalendarDisabled() {
  const [date, setDate] = useState<Date | undefined>(new Date(2025, 5, 12))
  return (
    <Calendar
      mode="single"
      defaultMonth={date}
      selected={date}
      onSelect={setDate}
      disabled={[{ before: new Date(2025, 5, 9) }, { dayOfWeek: [0, 6] }]}
    />
  )
}
