import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon, InputGroupText } from "@ui/base/input-group"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function InputGroupTextDemo() {
  return (
    <VStack gap={4} xstyle={widths.xs}>
      <InputGroup>
        <Input placeholder="0.00" inputMode="decimal" aria-label="Amount" />
        <InputGroupAddon>
          <InputGroupText>$</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>USD</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <Input placeholder="ada" aria-label="Username" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>@carbon.style</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </VStack>
  )
}
