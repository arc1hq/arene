import { ToggleGroup, ToggleGroupItem } from "@ui/base/toggle-group"

export default function ToggleGroupOutline() {
  return (
    <ToggleGroup aria-label="Inbox" variant="outline" defaultValue={["all"]}>
      <ToggleGroupItem value="all" aria-label="Toggle all">
        All
      </ToggleGroupItem>
      <ToggleGroupItem value="unread" aria-label="Toggle unread">
        Unread
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
