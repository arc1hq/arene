import { Label } from "@ui/base/label"
import { HStack } from "@ui/base/stack"
import { Switch } from "@ui/base/switch"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./switch.controls"

export default function SwitchPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <HStack gap={2} align="center">
      <Switch key={String(props.defaultChecked)} id="focus-mode" {...props} />
      <Label htmlFor="focus-mode" disabled={props.disabled}>
        Focus mode
      </Label>
    </HStack>
  )
}
