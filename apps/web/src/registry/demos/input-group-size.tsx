import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon, InputGroupButton } from "@ui/base/input-group"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"

export default function InputGroupSize() {
  return (
    <VStack gap={3} xstyle={widths.xs}>
      {(["sm", "default"] as const).map((size) => (
        <InputGroup key={size} size={size}>
          <Input placeholder="Search" aria-label="Search" />
          <InputGroupAddon>
            <MagnifyingGlassIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Clear">
              <XIcon aria-hidden="true" />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </VStack>
  )
}
