import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function InputFile() {
  return (
    <VStack gap={2} xstyle={widths.xs}>
      <Label htmlFor="input-file-avatar">Avatar</Label>
      <Input id="input-file-avatar" type="file" accept="image/*" />
    </VStack>
  )
}
