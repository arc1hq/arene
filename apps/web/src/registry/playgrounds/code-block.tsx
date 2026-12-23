import { TerminalIcon } from "@phosphor-icons/react/dist/csr/Terminal"
import { CodeBlock, Pre } from "@ui/base/code-block"
import { VStack } from "@ui/base/stack"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./code-block.controls"

const output = `$ npm run build
vite v7.1.4 building for production...
✓ 412 modules transformed.
dist/assets/index-Bx3k9aQe.css   18.92 kB │ gzip:  4.61 kB
dist/assets/index-C7mR2fLp.js   214.37 kB │ gzip: 68.05 kB
(!) Some chunks are larger than 200 kB after minification. Use dynamic import() to split them.
✓ built in 2.14s`

export default function CodeBlockPlayground({
  title,
  icon,
  defaultWrap,
  allowCopy,
}: PlaygroundValues<typeof controls>) {
  return (
    <VStack xstyle={widths.lg}>
      <CodeBlock
        key={String(defaultWrap)}
        title={title || undefined}
        icon={icon && title ? <TerminalIcon /> : undefined}
        defaultWrap={defaultWrap}
        allowCopy={allowCopy}
      >
        <Pre>
          <code>{output}</code>
        </Pre>
      </CodeBlock>
    </VStack>
  )
}
