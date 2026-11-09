import { Badge } from "@ui/base/badge"
import { HStack } from "@ui/base/stack"
import { BadgeCheck, Bookmark } from "lucide-react"

export default function BadgeWithIcon() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Badge variant="secondary" iconPosition="start">
        <BadgeCheck />
        Verified
      </Badge>
      <Badge variant="outline" iconPosition="end">
        Bookmark
        <Bookmark />
      </Badge>
    </HStack>
  )
}
