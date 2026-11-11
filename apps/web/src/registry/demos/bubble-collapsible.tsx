"use client"

import { useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Bubble, BubbleContent } from "@ui/base/bubble"
import { Button } from "@ui/base/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  collapsibleStyles,
} from "@ui/base/collapsible"
import { VStack } from "@ui/base/stack"
import { color } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"

const styles = stylex.create({
  trigger: { paddingInline: 0, color: color.mutedForeground },
})

const [summary, ...details] = [
  "The accessibility review found two focus states that were visually too subtle in dark mode.",
  "I checked the dialog, menu, and drawer paths because each one renders focusable controls inside a layered surface.",
  "The dialog and drawer are fine. The menu needs the hover and focus tokens split so keyboard focus stays visible when the pointer is not involved.",
  "I also recommend keeping the change in the style file instead of the primitive so the other themes can choose their own focus treatment later.",
]

export default function BubbleCollapsible() {
  const [open, setOpen] = useState(false)

  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble variant="secondary">
        <BubbleContent>How can I help you today?</BubbleContent>
      </Bubble>
      <Bubble variant="secondary" align="end">
        <BubbleContent>
          <Collapsible open={open} onOpenChange={setOpen}>
            <p>{summary}</p>
            <CollapsibleContent>
              <VStack gap={2} paddingBlockStart={2}>
                {details.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </VStack>
            </CollapsibleContent>
            <CollapsibleTrigger render={<Button variant="link" xstyle={styles.trigger} />}>
              {open ? "Show less" : "Show more"}
              <CaretDownIcon aria-hidden="true" {...stylex.props(collapsibleStyles.chevron)} />
            </CollapsibleTrigger>
          </Collapsible>
        </BubbleContent>
      </Bubble>
    </VStack>
  )
}
