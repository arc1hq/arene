import { useState } from "react"
import { Calendar, type DateRange } from "@ui/base/calendar"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./calendar.controls"

type Values = PlaygroundValues<typeof controls>
type View = Omit<Values, "mode">

const month = new Date(2025, 5)

function Single(props: View) {
  const [selected, setSelected] = useState<Date | undefined>(new Date(2025, 5, 12))
  return (
    <Calendar
      mode="single"
      {...props}
      defaultMonth={month}
      selected={selected}
      onSelect={setSelected}
    />
  )
}

function Multiple(props: View) {
  const [selected, setSelected] = useState<Date[] | undefined>([
    new Date(2025, 5, 10),
    new Date(2025, 5, 12),
    new Date(2025, 5, 19),
  ])
  return (
    <Calendar
      mode="multiple"
      {...props}
      defaultMonth={month}
      selected={selected}
      onSelect={setSelected}
    />
  )
}

function Range(props: View) {
  const [selected, setSelected] = useState<DateRange | undefined>({
    from: new Date(2025, 5, 10),
    to: new Date(2025, 5, 19),
  })
  return (
    <Calendar
      mode="range"
      {...props}
      defaultMonth={month}
      selected={selected}
      onSelect={setSelected}
    />
  )
}

const modes = { single: Single, multiple: Multiple, range: Range }

export default function CalendarPlayground({ mode, ...props }: Values) {
  const View = modes[mode]
  return <View {...props} />
}
