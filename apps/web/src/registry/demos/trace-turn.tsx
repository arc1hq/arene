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
  error: { color: color.destructive },
})

export default function TraceTurn() {
  return (
    <TraceCollapsible defaultOpen xstyle={widths.sm}>
      <TraceCollapsibleTrigger>
        <TraceLine status="error">
          <TraceTitle>Worked for 2m 4s, 1 command failed</TraceTitle>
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
                I should check which package managers are installed before I scaffold anything.
              </TraceCollapsibleContent>
            </TraceCollapsible>
            <TraceCollapsible defaultOpen>
              <TraceCollapsibleTrigger>
                <TraceLine status="error">
                  <TraceIcon>
                    <TerminalIcon />
                  </TraceIcon>
                  <TraceTitle>Ran 2 commands, 1 failed</TraceTitle>
                </TraceLine>
              </TraceCollapsibleTrigger>
              <TraceCollapsibleContent keepMounted>
                <Trace>
                  <TraceLine>
                    <TraceIcon>
                      <TerminalIcon />
                    </TraceIcon>
                    <TraceTitle>Ran node --version</TraceTitle>
                  </TraceLine>
                  <TraceCollapsible>
                    <TraceCollapsibleTrigger>
                      <TraceLine status="error">
                        <TraceIcon>
                          <TerminalIcon />
                        </TraceIcon>
                        <TraceTitle>Failed to run pnpm --version</TraceTitle>
                      </TraceLine>
                    </TraceCollapsibleTrigger>
                    <TraceCollapsibleContent>
                      <CodeBlock defaultWrap>
                        <Pre xstyle={styles.error}>
                          <code>command not found: pnpm</code>
                        </Pre>
                      </CodeBlock>
                    </TraceCollapsibleContent>
                  </TraceCollapsible>
                </Trace>
              </TraceCollapsibleContent>
            </TraceCollapsible>
          </Trace>
          <Text render={<p />}>Node is installed and pnpm is not. Reading the docs config.</Text>
          <Trace>
            <TraceLine render={<a href="#turn" />}>
              <TraceIcon>
                <FileTextIcon />
              </TraceIcon>
              <TraceTitle>Read apps/web/src/lib/docs.ts</TraceTitle>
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
