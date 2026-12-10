import { Input } from "@ui/base/input"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function InputSize() {
  return (
    <VStack gap={3} xstyle={widths.xs}>
      <Input size="sm" placeholder="Small" aria-label="Small" />
      <Input size="default" placeholder="Default" aria-label="Default" />
    </VStack>
  )
}
