import { Button } from "@ui/base/button"
import { HStack } from "@ui/base/stack"

export default function ButtonDisabled() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled focusableWhenDisabled>
        Focusable
      </Button>
      <Button variant="ghost" disabled nativeButton={false} render={<span />}>
        Not a button
      </Button>
    </HStack>
  )
}
