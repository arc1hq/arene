import * as stylex from "@stylexjs/stylex"
import { Spinner } from "@ui/base/spinner"
import { HStack } from "@ui/base/stack"
import { color, leading, radius, text, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  row: {
    width: "100%",
    maxWidth: width.xs,
    borderRadius: radius.xl,
    backgroundColor: color.muted,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  amount: { marginInlineStart: "auto", fontVariantNumeric: "tabular-nums" },
})

export default function SpinnerDemo() {
  return (
    <HStack align="center" gap={3} padding={4} xstyle={styles.row}>
      <Spinner />
      <span>Processing payment...</span>
      <span {...stylex.props(styles.amount)}>$100.00</span>
    </HStack>
  )
}
