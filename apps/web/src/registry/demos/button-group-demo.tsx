import { Button } from "@ui/base/button"
import { ButtonGroup } from "@ui/base/button-group"
import { Archive, Clock, MailOpen, Trash2 } from "lucide-react"

export default function ButtonGroupDemo() {
  return (
    <ButtonGroup aria-label="Message actions">
      <Button variant="outline" size="icon" aria-label="Archive">
        <Archive />
      </Button>
      <Button variant="outline" size="icon" aria-label="Mark as read">
        <MailOpen />
      </Button>
      <Button variant="outline" size="icon" aria-label="Snooze">
        <Clock />
      </Button>
      <Button variant="outline" size="icon" aria-label="Delete">
        <Trash2 />
      </Button>
    </ButtonGroup>
  )
}
