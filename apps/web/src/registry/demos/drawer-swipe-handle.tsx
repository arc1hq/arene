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
import { HStack, VStack } from "@ui/base/stack"
import { color, radius } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  placeholder: {
    flexGrow: 1,
    minHeight: "8rem",
    borderRadius: radius.xl,
    backgroundColor: color.muted,
  },
})

export default function DrawerSwipeHandleDemo() {
  return (
    <HStack gap={2} wrap="wrap" justify="center">
      <Drawer showSwipeHandle>
        <DrawerTrigger render={<Button variant="outline" />}>Bottom</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Drag me down</DrawerTitle>
            <DrawerDescription>
              The bar marks the grab target; the strip around it drags too.
            </DrawerDescription>
          </DrawerHeader>
          <VStack grow padding={4}>
            <div {...stylex.props(styles.placeholder)} />
          </VStack>
          <DrawerFooter>
            <DrawerClose render={<Button variant="secondary" />}>Close</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
      <Drawer showSwipeHandle swipeDirection="right">
        <DrawerTrigger render={<Button variant="outline" />}>Side</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Drag me right</DrawerTitle>
            <DrawerDescription>A side drawer stands its handle on end.</DrawerDescription>
          </DrawerHeader>
          <VStack grow padding={4}>
            <div {...stylex.props(styles.placeholder)} />
          </VStack>
          <DrawerFooter>
            <DrawerClose render={<Button variant="secondary" />}>Close</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </HStack>
  )
}
