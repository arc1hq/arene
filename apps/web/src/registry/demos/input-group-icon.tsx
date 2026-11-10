import * as stylex from "@stylexjs/stylex"
import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon } from "@ui/base/input-group"
import { VStack } from "@ui/base/stack"
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check"
import { CreditCardIcon } from "@phosphor-icons/react/dist/csr/CreditCard"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"

const styles = stylex.create({
  stack: { width: "100%", maxWidth: "20rem" },
})

export default function InputGroupIcon() {
  return (
    <VStack gap={4} xstyle={styles.stack}>
      <InputGroup>
        <Input placeholder="Search" aria-label="Search" />
        <InputGroupAddon>
          <MagnifyingGlassIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <Input placeholder="Card number" aria-label="Card number" />
        <InputGroupAddon>
          <CreditCardIcon aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <CheckIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
    </VStack>
  )
}
