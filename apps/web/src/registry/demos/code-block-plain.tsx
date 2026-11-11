import * as stylex from "@stylexjs/stylex"
import { CodeBlock, Pre } from "@ui/base/code-block"
import { widths } from "@ui/theme/widths"

const output = `{
  "id": "call_8f2c",
  "name": "search_docs",
  "arguments": { "query": "dark mode tokens", "limit": 3 },
  "status": "completed"
}`

export default function CodeBlockPlain() {
  return (
    <div {...stylex.props(widths.lg)}>
      <CodeBlock>
        <Pre>
          <code>{output}</code>
        </Pre>
      </CodeBlock>
    </div>
  )
}
