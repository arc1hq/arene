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
            <TraceTitle>Ran node --version</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Output>{"$ node --version\nv24.18.0"}</Output>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible open={open} onOpenChange={setOpen}>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon />
            </TraceIcon>
            <TraceTitle>Ran pnpm --version</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <Output>{"$ pnpm --version\n10.33.4"}</Output>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <Button variant="outline" size="sm" onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"} the pnpm output
      </Button>
    </VStack>
  )
}
