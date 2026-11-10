import { Button } from "@ui/base/button"
import { ButtonGroup } from "@ui/base/button-group"
import { HStack } from "@ui/base/stack"
import { CaretLeftIcon } from "@phosphor-icons/react/dist/csr/CaretLeft"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"

export default function ButtonGroupNested() {
  return (
    <HStack gap={2}>
      <ButtonGroup aria-label="Pages">
        <Button variant="outline">1</Button>
        <Button variant="outline">2</Button>
        <Button variant="outline">3</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Pagination">
        <Button variant="outline" size="icon" aria-label="Previous">
          <CaretLeftIcon aria-hidden="true" />
        </Button>
        <Button variant="outline" size="icon" aria-label="Next">
          <CaretRightIcon aria-hidden="true" />
        </Button>
      </ButtonGroup>
    </HStack>
  )
}
