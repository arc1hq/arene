import { Button } from "@ui/base/button"
import { Input } from "@ui/base/input"
import { HStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function InputInline() {
  return (
    <HStack gap={2} xstyle={widths.xs}>
      <Input type="email" placeholder="me@example.com" aria-label="Email" />
      <Button variant="outline">Subscribe</Button>
    </HStack>
  )
}
