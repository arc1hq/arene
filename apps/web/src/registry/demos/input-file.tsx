import * as stylex from "@stylexjs/stylex"
import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "20rem" },
})

export default function InputFile() {
  return (
    <VStack gap={2} xstyle={styles.field}>
      <Label htmlFor="input-file-avatar">Avatar</Label>
      <Input id="input-file-avatar" type="file" accept="image/*" />
    </VStack>
  )
}
