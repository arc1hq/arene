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
  "The contrast check found two text colours that fall below 4.5:1 on the muted background.",
  "I measured every token pair the docs use for body text, captions and placeholders, in both the light and the dark scheme.",
  "Body text and captions pass. Placeholder text fails in the light scheme, and the disabled label fails in both, each by a small margin.",
  "I suggest raising the lightness of those two tokens only, so the rest of the palette and every component built on it stays the same.",
]

export default function BubbleCollapsible() {
  const [open, setOpen] = useState(false)

  return (
    <VStack gap={8} xstyle={widths.sm}>
      <Bubble variant="secondary">
        <BubbleContent>Did the contrast review find anything?</BubbleContent>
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
