import { Button } from "@ui/base/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@ui/base/drawer"
import { Field, FieldLabel } from "@ui/base/field"
import { Input } from "@ui/base/input"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./drawer.controls"

export default function DrawerPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <Drawer {...props}>
      <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Writing goal</DrawerTitle>
          <DrawerDescription>Set how many words you want to write each day.</DrawerDescription>
        </DrawerHeader>
        <VStack grow padding={4} xstyle={widths.sm}>
          <Field>
            <FieldLabel>Words per day</FieldLabel>
            <Input type="number" defaultValue={350} />
          </Field>
        </VStack>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
          <Button>Submit</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
