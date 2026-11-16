import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus"
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus"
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
import { Text } from "@ui/base/text"
import { color, font, leading, radius, space, text, tracking, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  body: { maxWidth: width.sm, marginInline: "auto", width: "100%" },
  round: { borderRadius: radius.full },
  goal: {
    fontFamily: font.mono,
    fontSize: text.xl4,
    lineHeight: leading.xl4,
    fontWeight: 600,
    letterSpacing: tracking.tight,
    fontVariantNumeric: "tabular-nums",
  },
  chart: { display: "flex", alignItems: "flex-end", gap: space.s1, height: space.s16 },
  bar: { flexGrow: 1, borderRadius: radius.xs, backgroundColor: color.muted },
})

const bars = [40, 62, 35, 78, 55, 90, 48]

export default function DrawerDemo() {
  const [goal, setGoal] = useState(350)

  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Writing goal</DrawerTitle>
          <DrawerDescription>Set how many words you want to write each day.</DrawerDescription>
        </DrawerHeader>
        <VStack gap={6} padding={4} xstyle={styles.body}>
          <HStack align="center" justify="between" gap={4}>
            <Button
              variant="outline"
              size="icon"
              xstyle={styles.round}
              aria-label="Decrease goal"
              onClick={() => setGoal((value) => Math.max(200, value - 10))}
            >
              <MinusIcon aria-hidden="true" />
            </Button>
            <VStack align="center" gap={0.5}>
              <span {...stylex.props(styles.goal)}>{goal}</span>
              <Text size="xs" tone="muted">
                words / day
              </Text>
            </VStack>
            <Button
              variant="outline"
              size="icon"
              xstyle={styles.round}
              aria-label="Increase goal"
              onClick={() => setGoal((value) => Math.min(600, value + 10))}
            >
              <PlusIcon aria-hidden="true" />
            </Button>
          </HStack>
          <div {...stylex.props(styles.chart)} aria-hidden="true">
            {bars.map((height) => {
              const sx = stylex.props(styles.bar)
              return <div key={height} {...sx} style={{ ...sx.style, height: `${height}%` }} />
            })}
          </div>
        </VStack>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
          <Button>Submit</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
