import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"

export default function AvatarBadgeIcon() {
  return (
    <Avatar size="lg">
      <AvatarImage src="https://github.com/ry.png" alt="@ry" />
      <AvatarFallback>RY</AvatarFallback>
      <AvatarBadge>
        <PlusIcon aria-hidden="true" />
      </AvatarBadge>
    </Avatar>
  )
}
