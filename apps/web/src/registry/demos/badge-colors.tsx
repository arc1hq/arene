import * as stylex from "@stylexjs/stylex"
import { Badge } from "@ui/base/badge"
import { HStack } from "@ui/base/stack"
import { color } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  info: {
    backgroundColor: color.infoBg,
    borderColor: color.infoBorder,
    color: color.info,
  },
  success: {
    backgroundColor: color.successBg,
    borderColor: color.successBorder,
    color: color.success,
  },
  warn: {
    backgroundColor: color.warningBg,
    borderColor: color.warningBorder,
    color: color.warning,
  },
  tip: {
    backgroundColor: color.tipBg,
    borderColor: color.tipBorder,
    color: color.tip,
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
