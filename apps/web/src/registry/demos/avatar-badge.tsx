import * as stylex from "@stylexjs/stylex"
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { color } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  online: { backgroundColor: color.success },
})

export default function AvatarWithBadge() {
  return (
    <Avatar>
      <AvatarImage src="https://github.com/rudrodip.png" alt="@rudrodip" />
      <AvatarFallback>RD</AvatarFallback>
      <AvatarBadge xstyle={styles.online} />
    </Avatar>
  )
}
