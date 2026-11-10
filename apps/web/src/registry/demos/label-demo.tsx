import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function LabelDemo() {
  return (
    <VStack gap={2} xstyle={widths.xs}>
      <Label htmlFor="label-demo-email">Email</Label>
      <Input id="label-demo-email" type="email" placeholder="me@example.com" />
    </VStack>
  )
}
