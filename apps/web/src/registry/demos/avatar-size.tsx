import { Avatar, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { HStack } from "@ui/base/stack"

export default function AvatarSize() {
  return (
    <HStack align="center" gap={2} wrap="wrap">
      <Avatar size="sm">
        <AvatarImage src="https://github.com/rudrodip.png" alt="@rudrodip" />
        <AvatarFallback>RD</AvatarFallback>
      </Avatar>
      <Avatar size="default">
        <AvatarImage src="https://github.com/rudrodip.png" alt="@rudrodip" />
        <AvatarFallback>RD</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="https://github.com/rudrodip.png" alt="@rudrodip" />
        <AvatarFallback>RD</AvatarFallback>
      </Avatar>
    </HStack>
  )
}
