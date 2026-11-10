import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { widths } from "@ui/theme/widths"

export default function InputDemo() {
  return (
    <VStack gap={2} xstyle={widths.xs}>
      <Label htmlFor="input-demo-key">API key</Label>
      <Input id="input-demo-key" type="password" placeholder="sk-..." />
      <Text size="sm" tone="muted">
        Encrypted at rest. Rotate it any time.
      </Text>
    </VStack>
  )
}
