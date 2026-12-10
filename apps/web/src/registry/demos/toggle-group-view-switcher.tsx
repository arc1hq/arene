"use client"

import { useState } from "react"
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/csr/CalendarBlank"
import { KanbanIcon } from "@phosphor-icons/react/dist/csr/Kanban"
import { ListIcon } from "@phosphor-icons/react/dist/csr/List"
import { ToggleGroup, ToggleGroupItem } from "@ui/base/toggle-group"

export default function ToggleGroupViewSwitcher() {
  const [view, setView] = useState(["list"])
  return (
    <ToggleGroup
      aria-label="View"
      multiple={false}
      spacing={0}
      value={view}
      onValueChange={(next) => {
        if (next.length > 0) setView(next)
      }}
    >
      <ToggleGroupItem value="list">
        <ListIcon aria-hidden="true" />
        List
      </ToggleGroupItem>
      <ToggleGroupItem value="board">
        <KanbanIcon aria-hidden="true" />
        Board
      </ToggleGroupItem>
      <ToggleGroupItem value="calendar">
        <CalendarBlankIcon aria-hidden="true" />
        Calendar
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
