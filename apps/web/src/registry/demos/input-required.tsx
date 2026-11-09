import * as stylex from "@stylexjs/stylex"
import { Input } from "@ui/base/input"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"
import { color } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  field: { width: "100%", maxWidth: "20rem" },
  marker: { color: color.destructive },
})

export default function InputRequired() {
  return (
    <VStack gap={2} xstyle={styles.field}>
      <Label htmlFor="input-required-name">
        Workspace name
        <span {...stylex.props(styles.marker)} aria-hidden>
          *
        </span>
      </Label>
      <Input id="input-required-name" placeholder="Acme" required />
    </VStack>
  )
}
