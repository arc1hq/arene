import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"

export default function AvatarBadgeIcon() {
  return (
    <Avatar size="lg">
      <AvatarImage src="https://github.com/pranathip.png" alt="@pranathip" />
      <AvatarFallback>PP</AvatarFallback>
      <AvatarBadge>
        <PlusIcon aria-hidden="true" />
      </AvatarBadge>
    </Avatar>
  )
}
