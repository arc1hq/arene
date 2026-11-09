import * as stylex from "@stylexjs/stylex"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { Textarea } from "@ui/base/textarea"
import { color, leading, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "24rem" },
  hint: { color: color.mutedForeground, fontSize: text.sm, lineHeight: leading.sm },
})

export default function TextareaDemo() {
  return (
    <VStack gap={2} xstyle={styles.field}>
      <Label htmlFor="textarea-demo-message">Message</Label>
      <Textarea id="textarea-demo-message" placeholder="Type your message here." />
      <span {...stylex.props(styles.hint)}>The box grows as you type.</span>
    </VStack>
  )
}
