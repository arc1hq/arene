"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@ui/base/collapsible"
import { HStack, VStack } from "@ui/base/stack"
import { color, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { CaretUpDownIcon } from "@phosphor-icons/react/dist/csr/CaretUpDown"

const styles = stylex.create({
  root: { width: "100%", maxWidth: "22rem" },
  title: { fontSize: text.sm, lineHeight: leading.sm, fontWeight: 600 },
  row: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "solid",
    paddingInline: space.s4,
    paddingBlock: space.s2,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  muted: { color: color.mutedForeground },
  medium: { fontWeight: 500 },
  content: { paddingBlockStart: space.s2 },
})

export default function CollapsibleDemo() {
  const [open, setOpen] = useState(false)

  return (
    <Collapsible open={open} onOpenChange={setOpen} xstyle={styles.root}>
      <VStack gap={2}>
        <HStack gap={4} align="center" justify="between" paddingInline={4}>
          <h4 {...stylex.props(styles.title)}>Order #4189</h4>
          <CollapsibleTrigger
            render={<Button variant="ghost" size="icon" aria-label="Toggle details" />}
          >
            <CaretUpDownIcon aria-hidden="true" />
          </CollapsibleTrigger>
        </HStack>
        <HStack align="center" justify="between" xstyle={styles.row}>
          <span {...stylex.props(styles.muted)}>Status</span>
          <span {...stylex.props(styles.medium)}>Shipped</span>
        </HStack>
      </VStack>
      <CollapsibleContent xstyle={styles.content}>
        <VStack gap={2}>
          <VStack xstyle={styles.row}>
            <p {...stylex.props(styles.medium)}>Shipping address</p>
            <p {...stylex.props(styles.muted)}>100 Market St, San Francisco</p>
          </VStack>
          <VStack xstyle={styles.row}>
            <p {...stylex.props(styles.medium)}>Items</p>
            <p {...stylex.props(styles.muted)}>2x Studio Headphones</p>
          </VStack>
        </VStack>
      </CollapsibleContent>
    </Collapsible>
  )
}
