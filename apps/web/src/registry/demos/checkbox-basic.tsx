import { Checkbox } from "@ui/base/checkbox"
import { Label } from "@ui/base/label"
import { HStack } from "@ui/base/stack"

export default function CheckboxBasic() {
  return (
    <HStack gap={2} align="center">
      <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
      <Label htmlFor="terms-checkbox-basic">Accept terms and conditions</Label>
    </HStack>
  )
}
