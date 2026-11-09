import * as stylex from "@stylexjs/stylex"
import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "20rem" },
})

export default function LabelDemo() {
  return (
    <VStack gap={2} xstyle={styles.field}>
      <Label htmlFor="label-demo-email">Email</Label>
      <Input id="label-demo-email" type="email" placeholder="me@example.com" />
    </VStack>
  )
}
