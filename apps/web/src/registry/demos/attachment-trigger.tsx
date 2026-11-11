import { FileMagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/FileMagnifyingGlass"
import { XIcon } from "@phosphor-icons/react/dist/csr/X"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@ui/base/attachment"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/base/dialog"
import { widths } from "@ui/theme/widths"

export default function AttachmentTriggerDemo() {
  return (
    <Dialog>
      <Attachment xstyle={widths.sm}>
        <AttachmentMedia>
          <FileMagnifyingGlassIcon aria-hidden="true" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>research-summary.pdf</AttachmentTitle>
          <AttachmentDescription>Open preview dialog</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove research-summary.pdf">
            <XIcon aria-hidden="true" />
          </AttachmentAction>
        </AttachmentActions>
        <AttachmentTrigger aria-label="Preview research-summary.pdf" render={<DialogTrigger />} />
      </Attachment>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>research-summary.pdf</DialogTitle>
          <DialogDescription>
            The trigger fills the attachment and opens this dialog. The actions sit above it and
            stay clickable on their own.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
