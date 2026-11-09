import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Popover, PopoverContent, PopoverTrigger } from "@ui/base/popover"
import { HStack } from "@ui/base/stack"

const styles = stylex.create({
  content: { width: "10rem" },
})

const alignments = ["start", "center", "end"] as const

export default function PopoverAlignments() {
  return (
    <HStack gap={6}>
      {alignments.map((align) => (
        <Popover key={align}>
          <PopoverTrigger render={<Button variant="outline" size="sm" />}>{align}</PopoverTrigger>
          <PopoverContent align={align} xstyle={styles.content}>
            Aligned to {align}
          </PopoverContent>
        </Popover>
      ))}
    </HStack>
  )
}
