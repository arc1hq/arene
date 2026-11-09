import * as stylex from "@stylexjs/stylex"
import { Badge } from "@ui/base/badge"
import { HStack } from "@ui/base/stack"
import { color } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  info: {
    backgroundColor: color.calloutInfoBg,
    borderColor: color.calloutInfoBorder,
    color: color.calloutInfoAccent,
  },
  success: {
    backgroundColor: color.calloutSuccessBg,
    borderColor: color.calloutSuccessBorder,
    color: color.calloutSuccessAccent,
  },
  warn: {
    backgroundColor: color.calloutWarnBg,
    borderColor: color.calloutWarnBorder,
    color: color.calloutWarnAccent,
  },
  tip: {
    backgroundColor: color.calloutTipBg,
    borderColor: color.calloutTipBorder,
    color: color.calloutTipAccent,
  },
})

export default function BadgeColors() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Badge xstyle={styles.info}>Info</Badge>
      <Badge xstyle={styles.success}>Success</Badge>
      <Badge xstyle={styles.warn}>Warning</Badge>
      <Badge xstyle={styles.tip}>Tip</Badge>
    </HStack>
  )
}
