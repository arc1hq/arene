"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@ui/base/collapsible"
import { HStack, VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { CaretUpDownIcon } from "@phosphor-icons/react/dist/csr/CaretUpDown"

const styles = stylex.create({
  title: { fontSize: text.sm, lineHeight: leading.sm, fontWeight: 600 },
  root: { width: "100%", maxWidth: "22rem" },
  row: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "solid",
    paddingInline: space.s4,
    paddingBlock: space.s2,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  content: { paddingBlockStart: space.s2 },
})

export default function CollapsibleDemo() {
  const [open, setOpen] = useState(false)

  return (
    <Collapsible open={open} onOpenChange={setOpen} xstyle={styles.root}>
      <VStack gap={2}>
        <HStack gap={4} align="center" justify="between" paddingInline={4}>
          <h4 {...stylex.props(styles.title)}>Loan #2207</h4>
          <CollapsibleTrigger
            render={<Button variant="ghost" size="icon" aria-label="Toggle details" />}
          >
            <CaretUpDownIcon aria-hidden="true" />
          </CollapsibleTrigger>
        </HStack>
        <HStack align="center" justify="between" xstyle={styles.row}>
          <Text tone="muted">Status</Text>
          <Text weight="medium">On loan</Text>
        </HStack>
      </VStack>
      <CollapsibleContent xstyle={styles.content}>
        <VStack gap={2}>
          <VStack xstyle={styles.row}>
            <Text render={<p />} weight="medium">
              Borrower
            </Text>
            <Text render={<p />} tone="muted">
              Emmy Noether, Göttingen
            </Text>
          </VStack>
          <VStack xstyle={styles.row}>
            <Text render={<p />} weight="medium">
              Items
            </Text>
            <Text render={<p />} tone="muted">
              1x Disquisitiones Arithmeticae
            </Text>
          </VStack>
        </VStack>
      </CollapsibleContent>
    </Collapsible>
  )
}
