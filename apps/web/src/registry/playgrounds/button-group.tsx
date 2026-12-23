import { ArchiveIcon } from "@phosphor-icons/react/dist/csr/Archive"
import { ClockIcon } from "@phosphor-icons/react/dist/csr/Clock"
import { EnvelopeOpenIcon } from "@phosphor-icons/react/dist/csr/EnvelopeOpen"
import { TrashIcon } from "@phosphor-icons/react/dist/csr/Trash"
import { Button } from "@ui/base/button"
import { ButtonGroup, ButtonGroupSeparator } from "@ui/base/button-group"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./button-group.controls"

export default function ButtonGroupPlayground({
  orientation,
  ...button
}: PlaygroundValues<typeof controls>) {
  const separated = button.variant !== "outline"
  return (
    <ButtonGroup orientation={orientation} aria-label="Message actions">
      <Button {...button} aria-label="Archive">
        <ArchiveIcon aria-hidden="true" />
      </Button>
      {separated && <ButtonGroupSeparator />}
      <Button {...button} aria-label="Mark as read">
        <EnvelopeOpenIcon aria-hidden="true" />
      </Button>
      {separated && <ButtonGroupSeparator />}
      <Button {...button} aria-label="Snooze">
        <ClockIcon aria-hidden="true" />
      </Button>
      {separated && <ButtonGroupSeparator />}
      <Button {...button} aria-label="Delete">
        <TrashIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  )
}
