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
  type DialogSize,
} from "@ui/base/dialog"
import { HStack } from "@ui/base/stack"

const sizes: DialogSize[] = ["sm", "default", "lg", "xl"]

export default function DialogSizeDemo() {
  return (
    <HStack gap={2} wrap="wrap" justify="center">
      {sizes.map((size) => (
        <Dialog key={size}>
          <DialogTrigger render={<Button variant="outline" />}>{size}</DialogTrigger>
          <DialogContent size={size}>
            <DialogHeader>
              <DialogTitle>Rename project</DialogTitle>
              <DialogDescription>
                The new name shows in the sidebar, in links and in every invite you send.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
              <Button>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ))}
    </HStack>
  )
}
