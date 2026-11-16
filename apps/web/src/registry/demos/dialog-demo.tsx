import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/base/dialog"
import { color, font, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  link: {
    overflow: "hidden",
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "solid",
    paddingInline: space.s2_5,
    paddingBlock: space.s2,
    backgroundColor: `color-mix(in oklab, ${color.muted} 50%, transparent)`,
    fontFamily: font.mono,
    fontSize: text.xs,
    lineHeight: leading.xs,
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
})

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Invite people</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite to project</DialogTitle>
          <DialogDescription>
            Send this link to anyone who should join as a viewer.
          </DialogDescription>
        </DialogHeader>
        <div {...stylex.props(styles.link)}>https://example.com/invite/9f3a12</div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button>Copy link</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
