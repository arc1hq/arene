import { Button } from "@ui/base/button"
import { ButtonGroup } from "@ui/base/button-group"
import { ArchiveIcon } from "@phosphor-icons/react/dist/csr/Archive"
import { ClockIcon } from "@phosphor-icons/react/dist/csr/Clock"
import { EnvelopeOpenIcon } from "@phosphor-icons/react/dist/csr/EnvelopeOpen"
import { TrashIcon } from "@phosphor-icons/react/dist/csr/Trash"

export default function ButtonGroupDemo() {
  return (
    <ButtonGroup aria-label="Message actions">
      <Button variant="outline" size="icon" aria-label="Archive">
        <ArchiveIcon aria-hidden="true" />
      </Button>
      <Button variant="outline" size="icon" aria-label="Mark as read">
        <EnvelopeOpenIcon aria-hidden="true" />
      </Button>
      <Button variant="outline" size="icon" aria-label="Snooze">
        <ClockIcon aria-hidden="true" />
      </Button>
      <Button variant="outline" size="icon" aria-label="Delete">
        <TrashIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  )
}
