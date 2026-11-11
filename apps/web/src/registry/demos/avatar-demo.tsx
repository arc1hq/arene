import * as stylex from "@stylexjs/stylex"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@ui/base/avatar"
import { HStack } from "@ui/base/stack"
import { color } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  online: { backgroundColor: color.success },
})

export default function AvatarDemo() {
  return (
    <HStack align="center" gap={6} wrap="wrap">
      <Avatar>
        <AvatarImage src="https://github.com/arc1hq.png" alt="@arc1hq" />
        <AvatarFallback>A1</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="https://github.com/sachigoyal.png" alt="@sachigoyal" />
        <AvatarFallback>SG</AvatarFallback>
        <AvatarBadge xstyle={styles.online} />
      </Avatar>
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
    </HStack>
  )
}
