import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { HStack } from "@ui/base/stack"
import { radius } from "@ui/theme/tokens.stylex"
import { ArrowUpIcon } from "@phosphor-icons/react/dist/csr/ArrowUp"

const styles = stylex.create({
  pill: { borderRadius: radius.full },
})

export default function ButtonRounded() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Button xstyle={styles.pill}>Rounded</Button>
      <Button variant="outline" xstyle={styles.pill}>
        Rounded
      </Button>
      <Button size="icon" xstyle={styles.pill} aria-label="Send">
        <ArrowUpIcon aria-hidden="true" />
      </Button>
    </HStack>
  )
}
