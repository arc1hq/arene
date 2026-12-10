"use client"

import { useId, useState } from "react"
import { Calendar } from "@ui/base/calendar"
import { DatePicker, DatePickerContent, DatePickerTrigger } from "@ui/base/date-picker"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"

const format = new Intl.DateTimeFormat("en-US", { dateStyle: "long" })

export default function DatePickerDropdown() {
  const [open, setOpen] = useState(false)
  const [date, setDate] = useState<Date>()
  const labelId = useId()
  return (
    <VStack gap={2}>
      <Label id={labelId}>Date of birth</Label>
      <DatePicker open={open} onOpenChange={setOpen}>
        <DatePickerTrigger aria-labelledby={labelId}>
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
    </VStack>
  )
}
