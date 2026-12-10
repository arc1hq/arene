import { VStack } from "@ui/base/stack"
import { Textarea } from "@ui/base/textarea"
import { widths } from "@ui/theme/widths"

export default function TextareaSize() {
  return (
    <VStack gap={3} xstyle={widths.sm}>
      <Textarea size="sm" placeholder="Small" aria-label="Small" />
      <Textarea size="default" placeholder="Default" aria-label="Default" />
    </VStack>
  )
}
