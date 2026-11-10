import { useState, type ComponentProps } from "react"
import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@ui/base/drawer"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { radius, space } from "@ui/theme/tokens.stylex"

const snapPoints = [0.3, 0.6, 1]

const styles = stylex.create({
  body: { overflowY: "auto" },
  row: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "solid",
    paddingInline: space.s3,
    paddingBlock: space.s2,
  },
})

const commits = [
  { message: "Fix the drawer bleed at fractional zoom", author: "sarah", sha: "9f3a12c" },
  { message: "Pin the scrim to the layout viewport on iOS", author: "mike", sha: "4b81ef0" },
  { message: "Derive the stack scale from the nesting count", author: "lisa", sha: "2c7d445" },
  { message: "Drop the duration while a swipe is live", author: "james", sha: "e10b93a" },
  { message: "Move the swipe handle to the leaving edge", author: "sarah", sha: "77c5d21" },
  { message: "Clamp a vertical drawer to the viewport", author: "mike", sha: "0ab34f9" },
  { message: "Read the snap offset off the popup", author: "lisa", sha: "5de70b6" },
  { message: "Give the handle a full-strip grab target", author: "james", sha: "c92f108" },
]

export default function DrawerSnapPoints() {
  const [snapPoint, setSnapPoint] = useState<ComponentProps<typeof Drawer>["snapPoint"]>(0.3)

  return (
    <Drawer
      showSwipeHandle
      snapPoints={snapPoints}
      snapPoint={snapPoint}
      onSnapPointChange={setSnapPoint}
    >
      <DrawerTrigger render={<Button variant="outline" />}>Open activity</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Recent activity</DrawerTitle>
          <DrawerDescription>
            Drag the handle to move between a peek, a half sheet and full height.
          </DrawerDescription>
        </DrawerHeader>
        <VStack grow gap={2} padding={4} xstyle={styles.body}>
          {commits.map((commit) => (
            <div key={commit.sha} {...stylex.props(styles.row)}>
              <p>{commit.message}</p>
              <Text render={<p />} tone="muted">
                {commit.author} &middot; {commit.sha}
              </Text>
            </div>
          ))}
        </VStack>
      </DrawerContent>
    </Drawer>
  )
}
