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
import { Input } from "@ui/base/input"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./dialog.controls"

export default function DialogPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Invite people</DialogTrigger>
      <DialogContent {...props}>
        <DialogHeader>
          <DialogTitle>Invite to project</DialogTitle>
          <DialogDescription>
            Send this link to anyone who should join as a viewer.
          </DialogDescription>
        </DialogHeader>
        <Input readOnly aria-label="Invite link" defaultValue="https://example.com/invite/9f3a12" />
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button>Copy link</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
