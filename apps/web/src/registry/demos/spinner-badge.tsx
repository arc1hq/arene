import { Badge } from "@ui/base/badge"
import { Spinner } from "@ui/base/spinner"
import { HStack } from "@ui/base/stack"

export default function SpinnerBadge() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Badge iconPosition="start">
        <Spinner aria-hidden="true" />
        Syncing
      </Badge>
      <Badge variant="secondary" iconPosition="start">
        <Spinner aria-hidden="true" />
        Updating
      </Badge>
      <Badge variant="outline" iconPosition="end">
        Processing
        <Spinner aria-hidden="true" />
      </Badge>
    </HStack>
  )
}
