import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/base/dialog"
import { VStack } from "@ui/base/stack"
import { color, radius, space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  content: { maxHeight: "min(80vh, 28rem)", gridTemplateRows: "auto 1fr auto" },
  body: {
    overflowY: "auto",
    marginInline: `calc(-1 * ${space.s5})`,
    paddingInline: space.s5,
  },
  row: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "solid",
    paddingInline: space.s3,
    paddingBlock: space.s2,
  },
  meta: { color: color.mutedForeground },
})

const items = [
  { title: "Update the Q4 revenue projection", owner: "Sarah", due: "20 Feb" },
  { title: "Schedule the vendor review", owner: "Mike", due: "22 Feb" },
  { title: "Draft the headcount proposal", owner: "Lisa", due: "25 Feb" },
  { title: "Review the marketing allocation", owner: "James", due: "28 Feb" },
  { title: "Write the customer success playbook", owner: "Sarah", due: "1 Mar" },
  { title: "Segment the NPS survey by account size", owner: "James", due: "3 Mar" },
  { title: "Kick off the retention task force", owner: "Mike", due: "5 Mar" },
  { title: "Finalise the Q4 content calendar", owner: "Lisa", due: "7 Mar" },
]

export default function DialogStickyFooterDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Review action items</DialogTrigger>
      <DialogContent xstyle={styles.content}>
        <DialogHeader>
          <DialogTitle>Action items</DialogTitle>
          <DialogDescription>Eight items captured in this meeting.</DialogDescription>
        </DialogHeader>
        <VStack gap={2} xstyle={styles.body}>
          {items.map((item) => (
            <div key={item.title} {...stylex.props(styles.row)}>
              <p>{item.title}</p>
              <p {...stylex.props(styles.meta)}>
                {item.owner} &middot; due {item.due}
              </p>
            </div>
          ))}
        </VStack>
        <DialogFooter showCloseButton>
          <Button>Send reminders</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
