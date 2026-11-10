import { Button } from "@ui/base/button"
import { ButtonGroup } from "@ui/base/button-group"
import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"

export default function ButtonGroupOrientation() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <PlusIcon aria-hidden="true" />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <MinusIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  )
}
