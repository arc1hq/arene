import * as stylex from "@stylexjs/stylex"
import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { color, leading, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "20rem" },
  hint: { color: color.mutedForeground, fontSize: text.sm, lineHeight: leading.sm },
})

export default function InputDemo() {
  return (
    <VStack gap={2} xstyle={styles.field}>
      <Label htmlFor="input-demo-key">API key</Label>
      <Input id="input-demo-key" type="password" placeholder="sk-..." />
      <span {...stylex.props(styles.hint)}>Encrypted at rest. Rotate it any time.</span>
    </VStack>
  )
}
