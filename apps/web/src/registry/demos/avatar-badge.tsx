import * as stylex from "@stylexjs/stylex"
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { color } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  online: { backgroundColor: color.success },
})

export default function AvatarWithBadge() {
  return (
    <Avatar>
      <AvatarImage src="https://github.com/sachigoyal.png" alt="@sachigoyal" />
      <AvatarFallback>SG</AvatarFallback>
      <AvatarBadge xstyle={styles.online} />
    </Avatar>
  )
}
