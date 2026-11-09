import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Input } from "@ui/base/input"
import { HStack } from "@ui/base/stack"

const styles = stylex.create({
  row: { width: "100%", maxWidth: "20rem" },
})

export default function InputInline() {
  return (
    <HStack gap={2} xstyle={styles.row}>
      <Input type="email" placeholder="me@example.com" aria-label="Email" />
      <Button variant="outline">Subscribe</Button>
    </HStack>
  )
}
