/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */

import * as stylex from "@stylexjs/stylex"
import { color } from "@ui/theme/tokens.stylex"
import { Badge } from "@ui/base/badge"
import { HStack } from "@ui/base/stack"
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight"

const styles = stylex.create({
  primary: {
    backgroundColor: {
      default: color.primary,
      ":hover": `color-mix(in oklab, ${color.primary} 80%, transparent)`,
    },
  },
  outline: { backgroundColor: { default: null, ":hover": color.muted } },
})

export default function BadgeAsLink() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Badge
        xstyle={styles.primary}
        render={<a href="https://base-ui.com" target="_blank" rel="noopener noreferrer" />}
      >
        Base UI
      </Badge>
      <Badge
        variant="outline"
        xstyle={styles.outline}
        iconPosition="end"
        render={<a href="https://base-ui.com/react/utils/use-render" />}
      >
        useRender
        <ArrowUpRightIcon aria-hidden="true" />
      </Badge>
    </HStack>
  )
}
