/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
import { Badge } from "@ui/base/badge"
import { CodeBlock, Pre } from "@ui/base/code-block"
import { HStack } from "@ui/base/stack"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@ui/base/trace"
import { widths } from "@ui/theme/widths"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"

export default function TraceSteps() {
  return (
    <TraceCollapsible defaultOpen xstyle={widths.sm}>
      <TraceCollapsibleTrigger>
        <TraceLine status="running">
          <TraceTitle>Looking into the flaky date test</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent keepMounted>
        <Trace>
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceIcon>
                  <MagnifyingGlassIcon />
                </TraceIcon>
                <TraceTitle>Searched for the failing test name</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <HStack gap={1.5} wrap="wrap">
                <Badge variant="secondary">vitest.dev</Badge>
                <Badge variant="secondary">developer.mozilla.org</Badge>
              </HStack>
            </TraceCollapsibleContent>
          </TraceCollapsible>
          <TraceLine render={<a href="#steps" />}>
            <TraceIcon>
              <FileTextIcon />
            </TraceIcon>
            <TraceTitle>Read the last ten CI runs</TraceTitle>
            <TraceIcon>
              <CaretRightIcon />
            </TraceIcon>
          </TraceLine>
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine status="running">
                <TraceIcon>
                  <MagnifyingGlassIcon />
                </TraceIcon>
                <TraceTitle>Searching for timeZone</TraceTitle>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <CodeBlock defaultWrap>
                <Pre>
                  <code>timeZone toLocaleDateString</code>
                </Pre>
              </CodeBlock>
            </TraceCollapsibleContent>
          </TraceCollapsible>
        </Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}
