import { Button } from "@ui/base/button"
import { HStack } from "@ui/base/stack"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"

export default function ButtonIcon() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Button size="icon-xs" variant="outline" aria-label="Add">
        <PlusIcon aria-hidden="true" />
      </Button>
      <Button size="icon-sm" variant="outline" aria-label="Add">
        <PlusIcon aria-hidden="true" />
      </Button>
      <Button size="icon" variant="outline" aria-label="Add">
        <PlusIcon aria-hidden="true" />
      </Button>
      <Button size="icon-lg" variant="outline" aria-label="Add">
        <PlusIcon aria-hidden="true" />
      </Button>
    </HStack>
  )
}
