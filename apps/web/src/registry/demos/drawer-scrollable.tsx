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
import { Text } from "@ui/base/text"
import { radius, space } from "@ui/theme/tokens.stylex"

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

const releases = [
  { version: "2.4.0", note: "Drawer, hover card", date: "12 Sep" },
  { version: "2.3.1", note: "Checkbox indicator exit", date: "5 Sep" },
  { version: "2.3.0", note: "Checkbox, collapsible", date: "1 Sep" },
  { version: "2.2.0", note: "Avatar, card", date: "24 Aug" },
  { version: "2.1.0", note: "Input, input group, OTP", date: "18 Aug" },
  { version: "2.0.2", note: "Dialog footer bleed", date: "11 Aug" },
  { version: "2.0.1", note: "Alert dialog sizing", date: "7 Aug" },
  { version: "2.0.0", note: "StyleX migration", date: "29 Jul" },
  { version: "1.8.0", note: "Breadcrumb", date: "20 Jul" },
  { version: "1.7.0", note: "Button group", date: "14 Jul" },
]

export default function DrawerScrollable() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>Open changelog</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Changelog</DrawerTitle>
          <DrawerDescription>The body scrolls; the header and footer do not.</DrawerDescription>
        </DrawerHeader>
        <VStack grow gap={2} padding={4} xstyle={styles.body}>
          {releases.map((release) => (
            <div key={release.version} {...stylex.props(styles.row)}>
              <p>
                {release.version} &middot; {release.note}
              </p>
              <Text render={<p />} tone="muted">
                {release.date}
              </Text>
            </div>
          ))}
        </VStack>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
