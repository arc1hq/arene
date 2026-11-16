import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { Textarea } from "@ui/base/textarea"
import { Text } from "@ui/base/text"
import { widths } from "@ui/theme/widths"

export default function TextareaDemo() {
  return (
    <VStack gap={2} xstyle={widths.sm}>
      <Label htmlFor="textarea-demo-message">Message</Label>
      <Textarea id="textarea-demo-message" placeholder="Write a message to the lab." />
      <Text size="sm" tone="muted">
        The box grows as you type.
      </Text>
    </VStack>
  )
}
