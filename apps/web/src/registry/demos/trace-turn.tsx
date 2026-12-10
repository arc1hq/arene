/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
import * as stylex from "@stylexjs/stylex"
import { CodeBlock, Pre } from "@ui/base/code-block"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@ui/base/trace"
import { color } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import { BrainIcon } from "@phosphor-icons/react/dist/csr/Brain"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import { TerminalIcon } from "@phosphor-icons/react/dist/csr/Terminal"

const styles = stylex.create({
  reasoning: { whiteSpace: "pre-wrap" },
  error: { color: color.destructiveInk },
})

export default function TraceTurn() {
  return (
    <TraceCollapsible defaultOpen xstyle={widths.sm}>
      <TraceCollapsibleTrigger>
        <TraceLine status="error">
          <TraceTitle>Finished in 1m 38s with 1 error</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent keepMounted>
        <VStack gap={2}>
          <Trace>
            <TraceCollapsible>
              <TraceCollapsibleTrigger>
                <TraceLine>
                  <TraceIcon>
                    <BrainIcon />
                  </TraceIcon>
                  <TraceTitle>Thought</TraceTitle>
                  <TraceDescription>12s</TraceDescription>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent xstyle={styles.reasoning}>
                I should run the tests and the type checker before I touch the formatter.
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceCollapsible defaultOpen>
              <TraceCollapsibleTrigger>
                <TraceLine status="error">
                  <TraceIcon>
                    <TerminalIcon />
                  </TraceIcon>
                  <TraceTitle>Ran 2 checks, 1 with errors</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent keepMounted>
                <Trace>
                  <TraceLine>
                    <TraceIcon>
                      <TerminalIcon />
                    </TraceIcon>
                    <TraceTitle>Ran npx vitest run</TraceTitle>
                  </TraceLine>
                  <TraceCollapsible>
                    <TraceCollapsibleTrigger>
                      <TraceLine status="error">
                        <TraceIcon>
                          <TerminalIcon />
                        </TraceIcon>
                        <TraceTitle>Error running npx tsc --noEmit</TraceTitle>
                      </TraceLine>
                    </TraceCollapsibleTrigger>
                    <TraceCollapsibleContent>
                      <CodeBlock defaultWrap>
                        <Pre xstyle={styles.error}>
                          <code>
                            {
                              "src/lib/format-date.ts(14,5): error TS2322: Type 'string | undefined' is not assignable to type 'string'."
                            }
                          </code>
                        </Pre>
                      </CodeBlock>
                    </TraceCollapsibleContent>
                  </TraceCollapsible>
                </Trace>
              </TraceCollapsibleContent>
            </TraceCollapsible>
          </Trace>
          <Text render={<p />}>The tests pass and the types do not. Reading the formatter.</Text>
          <Trace>
            <TraceLine render={<a href="#turn" />}>
              <TraceIcon>
                <FileTextIcon />
              </TraceIcon>
              <TraceTitle>Read src/lib/format-date.ts</TraceTitle>
              <TraceIcon>
                <CaretRightIcon />
              </TraceIcon>
            </TraceLine>
          </Trace>
        </VStack>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}
