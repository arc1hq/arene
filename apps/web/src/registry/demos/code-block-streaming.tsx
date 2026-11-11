"use client"

import { useEffect, useState } from "react"
import { Button } from "@ui/base/button"
import { CodeBlock, Pre } from "@ui/base/code-block"
import { HStack, VStack } from "@ui/base/stack"
import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowClockwise"
import { TerminalIcon } from "@phosphor-icons/react/dist/csr/Terminal"
import { widths } from "@ui/theme/widths"

const lines = [
  "$ npm test",
  "> vitest run",
  "",
  " ✓ src/lib/format-bytes.test.ts (4 tests) 3ms",
  " ✓ src/lib/parse-sse.test.ts (7 tests) 6ms",
  " ✓ src/components/message.test.tsx (12 tests) 48ms",
  " ✓ src/routes/chat.test.tsx (9 tests) 112ms",
  "",
  " Test Files  4 passed (4)",
  "      Tests  32 passed (32)",
  "   Duration  1.42s",
]

export default function CodeBlockStreaming() {
  const [count, setCount] = useState(1)
  const done = count >= lines.length

  useEffect(() => {
    if (done) return
    const timeout = setTimeout(() => setCount(count + 1), 350)
    return () => clearTimeout(timeout)
  }, [count, done])

  return (
    <VStack gap={3} xstyle={widths.lg}>
      <CodeBlock title="Terminal" icon={<TerminalIcon />} defaultWrap>
        <Pre>
          <code>{lines.slice(0, count).join("\n")}</code>
        </Pre>
      </CodeBlock>
      <HStack justify="end">
        <Button variant="outline" size="sm" disabled={!done} onClick={() => setCount(1)}>
          <ArrowClockwiseIcon aria-hidden="true" />
          Replay
        </Button>
      </HStack>
    </VStack>
  )
}
