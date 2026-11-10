import { Field, FieldLabel } from "@ui/base/field"
import { Input } from "@ui/base/input"
import { InputGroup, InputGroupAddon } from "@ui/base/input-group"
import { VStack } from "@ui/base/stack"
import { EnvelopeIcon } from "@phosphor-icons/react/dist/csr/Envelope"
import { widths } from "@ui/theme/widths"

export default function InputGroupStates() {
  return (
    <VStack gap={4} xstyle={widths.xs}>
      <InputGroup disabled>
        <Input defaultValue="me@example.com" aria-label="Email" />
        <InputGroupAddon>
          <EnvelopeIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup invalid>
        <Input defaultValue="not-an-email" aria-label="Email" />
        <InputGroupAddon>
          <EnvelopeIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
      <Field invalid disabled>
        <FieldLabel>Email</FieldLabel>
        <InputGroup>
          <Input defaultValue="not-an-email" />
          <InputGroupAddon>
            <EnvelopeIcon aria-hidden="true" />
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </VStack>
  )
}
