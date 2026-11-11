import { CodeBlock, Pre } from "@ui/base/code-block"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"

export default function CodeBlockCopy() {
  return (
    <VStack gap={6} xstyle={widths.lg}>
      <CodeBlock title="Commit">
        <Pre>
          <code>{"9f3c2e1a7b4d8c06e5f2a1b9d3c7e4f8a2b6c0d1"}</code>
        </Pre>
      </CodeBlock>
      <CodeBlock title="Exit status" allowCopy={false}>
        <Pre>
          <code>{"Process exited with code 0"}</code>
        </Pre>
      </CodeBlock>
    </VStack>
  )
}
