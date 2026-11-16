"use client"

import { useState } from "react"
import { Button } from "@ui/base/button"
import { CodeBlock, Pre } from "@ui/base/code-block"
import { VStack } from "@ui/base/stack"
import {
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@ui/base/trace"
import { widths } from "@ui/theme/widths"
import { TerminalIcon } from "@phosphor-icons/react/dist/csr/Terminal"

function Output({ children }: { children: string }) {
  return (
    <CodeBlock defaultWrap>
      <Pre>
        <code>{children}</code>
      </Pre>
    </CodeBlock>
  )
}

export default function TraceOpen() {
  const [open, setOpen] = useState(false)

  return (
    <VStack align="start" gap={4} xstyle={widths.sm}>
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran git status --short</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Output>{"$ git status --short\n M src/lib/format-date.ts"}</Output>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible open={open} onOpenChange={setOpen}>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran git log --oneline -2</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Output>
            {
              "$ git log --oneline -2\n3f2c1ab Show event times in the local zone\n9d81e0c Add the events list"
            }
          </Output>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <Button variant="outline" size="sm" onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"} the git log
      </Button>
    </VStack>
  )
}
