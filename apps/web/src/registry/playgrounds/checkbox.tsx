import { Checkbox } from "@ui/base/checkbox"
import { Label } from "@ui/base/label"
import { HStack } from "@ui/base/stack"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./checkbox.controls"

export default function CheckboxPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <HStack gap={2} align="center">
      <Checkbox key={String(props.defaultChecked)} id="usage-policy" {...props} />
      <Label htmlFor="usage-policy" disabled={props.disabled}>
        Agree to the usage policy
      </Label>
    </HStack>
  )
}
