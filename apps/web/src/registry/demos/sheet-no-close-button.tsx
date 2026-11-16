import { Button } from "@ui/base/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@ui/base/sheet"

export default function SheetNoCloseButton() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open</SheetTrigger>
      <SheetContent showCloseButton={false}>
        <SheetHeader>
          <SheetTitle>Reading options</SheetTitle>
          <SheetDescription>
            There is no close button in the corner. Press Escape or click outside the sheet to close
            it.
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}
