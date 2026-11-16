import { Badge } from "@ui/base/badge"
import { HStack } from "@ui/base/stack"
import { SealCheckIcon } from "@phosphor-icons/react/dist/csr/SealCheck"
import { BookmarkSimpleIcon } from "@phosphor-icons/react/dist/csr/BookmarkSimple"

export default function BadgeWithIcon() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Badge variant="secondary" iconPosition="start">
        <SealCheckIcon aria-hidden="true" />
        Peer reviewed
      </Badge>
      <Badge variant="outline" iconPosition="end">
        Saved
        <BookmarkSimpleIcon aria-hidden="true" />
      </Badge>
    </HStack>
  )
}
