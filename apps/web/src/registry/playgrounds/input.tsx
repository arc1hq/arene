import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./input.controls"

export default function InputPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <VStack gap={2} xstyle={widths.xs}>
      <Label htmlFor="api-key" disabled={props.disabled}>
        API key
      </Label>
      <Input id="api-key" type="password" {...props} />
      <Text size="sm" tone="muted">
        Encrypted at rest. Rotate it any time.
      </Text>
    </VStack>
  )
}
