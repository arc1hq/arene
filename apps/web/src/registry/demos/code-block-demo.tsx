import * as stylex from "@stylexjs/stylex"
import { CodeBlock, Pre } from "@ui/base/code-block"
import { TerminalIcon } from "@phosphor-icons/react/dist/csr/Terminal"
import { widths } from "@ui/theme/widths"

const output = `$ npm run build
> vite build

vite v7.1.4 building for production...
✓ 412 modules transformed.
dist/index.html                  0.46 kB │ gzip:  0.30 kB
dist/assets/index-Bx3k9aQe.css   18.92 kB │ gzip:  4.61 kB
dist/assets/index-C7mR2fLp.js   214.37 kB │ gzip: 68.05 kB
✓ built in 2.14s`

export default function CodeBlockDemo() {
  return (
    <div {...stylex.props(widths.lg)}>
      <CodeBlock title="Terminal" icon={<TerminalIcon />}>
        <Pre>
          <code>{output}</code>
        </Pre>
      </CodeBlock>
    </div>
  )
}
