import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { Textarea } from "@ui/base/textarea"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./textarea.controls"

export default function TextareaPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <VStack gap={2} xstyle={widths.sm}>
      <Label htmlFor="message" disabled={props.disabled}>
        Message
      </Label>
      <Textarea id="message" {...props} />
      <Text size="sm" tone="muted">
        The box grows as you type.
      </Text>
    </VStack>
  )
}
