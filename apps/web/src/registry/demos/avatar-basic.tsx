import { Avatar, AvatarFallback, AvatarImage } from "@ui/base/avatar"

export default function AvatarBasic() {
  return (
    <Avatar>
      <AvatarImage src="https://github.com/rudrodip.png" alt="@rudrodip" />
      <AvatarFallback>RD</AvatarFallback>
    </Avatar>
  )
}
