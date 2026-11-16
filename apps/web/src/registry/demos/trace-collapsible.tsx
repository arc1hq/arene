import { CodeBlock, Pre } from "@ui/base/code-block"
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

export default function TraceCollapsibleDemo() {
  return (
    <TraceCollapsible xstyle={widths.sm}>
      <TraceCollapsibleTrigger>
        <TraceLine>
          <TraceIcon>
            <TerminalIcon />
          </TraceIcon>
          <TraceTitle>Ran npx tsc --version</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <CodeBlock defaultWrap>
          <Pre>
            <code>{"$ npx tsc --version\nVersion 7.0.2"}</code>
          </Pre>
        </CodeBlock>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}
