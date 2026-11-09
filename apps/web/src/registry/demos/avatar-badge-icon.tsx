import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { Plus } from "lucide-react"

export default function AvatarBadgeIcon() {
  return (
    <Avatar size="lg">
      <AvatarImage src="https://github.com/pranathip.png" alt="@pranathip" />
      <AvatarFallback>PP</AvatarFallback>
      <AvatarBadge>
        <Plus />
      </AvatarBadge>
    </Avatar>
  )
}
