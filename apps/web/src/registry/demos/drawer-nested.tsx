import * as stylex from "@stylexjs/stylex"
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
import { VStack } from "@ui/base/stack"
import { color, radius } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  placeholder: {
    flexGrow: 1,
    minHeight: "6rem",
    borderRadius: radius.xl,
    backgroundColor: color.muted,
  },
})

export default function DrawerNested() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Shipping address</DrawerTitle>
          <DrawerDescription>The drawer behind scales back and dims.</DrawerDescription>
        </DrawerHeader>
        <VStack grow padding={4}>
          <div {...stylex.props(styles.placeholder)} />
        </VStack>
        <DrawerFooter>
          <Drawer showSwipeHandle>
            <DrawerTrigger render={<Button variant="outline" />}>Add a note</DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Delivery note</DrawerTitle>
                <DrawerDescription>
                  Swipe this one down and the drawer underneath comes back with it.
                </DrawerDescription>
              </DrawerHeader>
              <VStack grow padding={4}>
                <div {...stylex.props(styles.placeholder)} />
              </VStack>
              <DrawerFooter>
                <DrawerClose render={<Button variant="secondary" />}>Cancel</DrawerClose>
                <Button>Save note</Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
          <Button>Save address</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
