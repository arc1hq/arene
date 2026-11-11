import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@ui/base/avatar"

export default function AvatarGroupCountDemo() {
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
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  )
}
