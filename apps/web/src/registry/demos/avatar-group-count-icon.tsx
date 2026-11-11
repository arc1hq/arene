import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@ui/base/avatar"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"

export default function AvatarGroupCountIcon() {
  return (
    <AvatarGroup>
      <Avatar>
        <AvatarImage src="https://github.com/rudrodip.png" alt="@rudrodip" />
        <AvatarFallback>RD</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="https://github.com/rudro-jamie.png" alt="@rudro-jamie" />
        <AvatarFallback>RJ</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="https://github.com/sachigoyal.png" alt="@sachigoyal" />
        <AvatarFallback>SG</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>
        <PlusIcon aria-hidden="true" />
      </AvatarGroupCount>
    </AvatarGroup>
  )
}
