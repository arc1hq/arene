import { Button } from "@ui/base/button"
import { ButtonGroup } from "@ui/base/button-group"
import { Minus, Plus } from "lucide-react"

export default function ButtonGroupOrientation() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Zoom">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <Plus />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <Minus />
      </Button>
    </ButtonGroup>
  )
}
