import { CodeBlock, Pre } from "@ui/base/code-block"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

const error = `Error: Request too large. The prompt is 212,431 tokens and the context window is 200,000 tokens. Remove some messages or summarize the conversation, then try again.`

export default function CodeBlockWrap() {
  return (
    <VStack gap={6} xstyle={widths.lg}>
      <CodeBlock title="Scrolls">
        <Pre>
          <code>{error}</code>
        </Pre>
      </CodeBlock>
      <CodeBlock title="Wraps" defaultWrap>
        <Pre>
          <code>{error}</code>
        </Pre>
      </CodeBlock>
    </VStack>
  )
}
