import { Button } from "@ui/base/button"
import { ButtonGroup, ButtonGroupText } from "@ui/base/button-group"
import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy"

export default function ButtonGroupTextDemo() {
  return (
    <ButtonGroup aria-label="Install command">
      <ButtonGroupText render={<code />}>npm install @base-ui/react</ButtonGroupText>
      <Button variant="outline" size="icon" aria-label="Copy command">
        <CopyIcon aria-hidden="true" />
      </Button>
    </ButtonGroup>
  )
}
