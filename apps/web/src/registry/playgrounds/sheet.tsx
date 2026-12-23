import { Button } from "@ui/base/button"
import { Field, FieldGroup, FieldLabel } from "@ui/base/field"
import { Input } from "@ui/base/input"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@ui/base/sheet"
import { VStack } from "@ui/base/stack"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./sheet.controls"

export default function SheetPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Edit profile</SheetTrigger>
      <SheetContent {...props}>
        <SheetHeader>
          <SheetTitle>Profile</SheetTitle>
          <SheetDescription>Update your name and username, then save.</SheetDescription>
        </SheetHeader>
        <VStack grow paddingInline={4}>
          <FieldGroup gap={6}>
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input defaultValue="Ada Lovelace" />
            </Field>
            <Field>
              <FieldLabel>Username</FieldLabel>
              <Input defaultValue="@lovelace" />
            </Field>
          </FieldGroup>
        </VStack>
        <SheetFooter>
          <Button type="submit">Save changes</Button>
          <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
