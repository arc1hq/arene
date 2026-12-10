/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */

import { Badge } from "@ui/base/badge"
import { HStack } from "@ui/base/stack"
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight"

export default function BadgeAsLink() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Badge render={<a href="https://base-ui.com" target="_blank" rel="noopener noreferrer" />}>
        Base UI
      </Badge>
      <Badge
        variant="outline"
        iconPosition="end"
        render={<a href="https://base-ui.com/react/utils/use-render" />}
      >
        useRender
        <ArrowUpRightIcon aria-hidden="true" />
      </Badge>
      <Badge variant="link" render={<a href="https://base-ui.com/react/overview/quick-start" />}>
        Quick start
      </Badge>
    </HStack>
  )
}
