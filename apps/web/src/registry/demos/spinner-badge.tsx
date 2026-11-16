import { Badge } from "@ui/base/badge"
import { Spinner } from "@ui/base/spinner"
import { HStack } from "@ui/base/stack"

export default function SpinnerBadge() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Badge iconPosition="start">
        <Spinner aria-hidden="true" />
        Building
      </Badge>
      <Badge variant="secondary" iconPosition="start">
        <Spinner aria-hidden="true" />
        Deploying
      </Badge>
      <Badge variant="outline" iconPosition="end">
        Indexing
        <Spinner aria-hidden="true" />
      </Badge>
    </HStack>
  )
}
