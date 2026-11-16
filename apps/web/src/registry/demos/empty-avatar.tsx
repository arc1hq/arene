import * as stylex from "@stylexjs/stylex"
import { Avatar, AvatarFallback, AvatarImage } from "@ui/base/avatar"
import { Button } from "@ui/base/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@ui/base/empty"

const styles = stylex.create({
  empty: { width: "100%" },
})

export default function EmptyAvatar() {
  return (
    <Empty xstyle={styles.empty}>
      <EmptyHeader>
        <EmptyMedia>
          <Avatar size="lg">
            <AvatarImage src="https://github.com/sachigoyal.png" alt="" />
            <AvatarFallback>SG</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>Away for now</EmptyTitle>
        <EmptyDescription>
          Messages you send now are delivered when they next sign in, usually within a day.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm" variant="outline">
          Send a note
        </Button>
      </EmptyContent>
    </Empty>
  )
}
