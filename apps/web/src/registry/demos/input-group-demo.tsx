import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupText } from "@ui/base/input-group"
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function InputGroupDemo() {
  return (
    <VStack gap={4} xstyle={widths.xs}>
      <InputGroup>
        <Input placeholder="Search projects" aria-label="Search projects" />
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>12 results</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <Input placeholder="Ask a question" aria-label="Ask a question" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="default" size="icon-xs" aria-label="Send">
            <ArrowUpIcon aria-hidden="true" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </VStack>
  )
}
