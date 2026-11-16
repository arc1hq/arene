import { Label } from "@ui/base/label"
import { HStack } from "@ui/base/stack"
import { Switch } from "@ui/base/switch"

export default function SwitchDemo() {
  return (
    <HStack gap={2} align="center">
      <Switch id="focus-mode" name="focus-mode" />
      <Label htmlFor="focus-mode">Focus mode</Label>
    </HStack>
  )
}
