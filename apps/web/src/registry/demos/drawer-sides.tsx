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

const directions = ["up", "right", "down", "left"] as const

const styles = stylex.create({
  placeholder: {
    flexGrow: 1,
    minHeight: "8rem",
    borderRadius: radius.xl,
    backgroundColor: color.muted,
  },
})

export default function DrawerSides() {
  return (
    <HStack gap={2} wrap="wrap" justify="center">
      {directions.map((direction) => (
        <Drawer key={direction} swipeDirection={direction}>
          <DrawerTrigger render={<Button variant="outline" />}>{direction}</DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Swipe {direction}</DrawerTitle>
              <DrawerDescription>
                A drawer enters from the edge it is dismissed toward.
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
      ))}
    </HStack>
  )
}
