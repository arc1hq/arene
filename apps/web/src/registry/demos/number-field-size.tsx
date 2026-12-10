import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@ui/base/number-field"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function NumberFieldSize() {
  return (
    <VStack gap={3} xstyle={widths.narrow}>
      {(["sm", "default"] as const).map((size) => (
        <NumberField key={size} size={size} defaultValue={4}>
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <NumberFieldInput aria-label={size === "sm" ? "Small" : "Default"} />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
      ))}
    </VStack>
  )
}
