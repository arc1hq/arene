/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
"use client"

import { useEffect, useState } from "react"
import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { CodeBlock, Pre } from "@ui/base/code-block"
import { Spinner } from "@ui/base/spinner"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@ui/base/trace"
import { states } from "@ui/theme/states"
import { color } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight"
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle"
import { GlobeIcon } from "@phosphor-icons/react/dist/csr/Globe"
import { WarningCircleIcon } from "@phosphor-icons/react/dist/csr/WarningCircle"

const styles = stylex.create({
  reasoning: { whiteSpace: "pre-wrap" },
  error: { color: color.destructive },
})

const reasoning =
  "CI installs with a frozen lockfile, so the install stops when package.json and pnpm-lock.yaml disagree. I should check what the last commit changed, then reproduce the install."

const tick = 50
const charMs = 15
const thought = reasoning.length * charMs

const commands = [
  { command: "pnpm --version", output: "10.18.0", start: thought + 200, end: thought + 900 },
  {
    command: "git diff --stat HEAD~1 -- package.json pnpm-lock.yaml",
    output: " package.json | 2 +-\n 1 file changed, 1 insertion(+), 1 deletion(-)",
    start: thought + 1000,
    end: thought + 1900,
  },
  {
    command: "pnpm install --frozen-lockfile",
    output:
      'ERR_PNPM_OUTDATED_LOCKFILE  Cannot install with "frozen-lockfile" because pnpm-lock.yaml is not up to date with package.json',
    failed: true,
    start: thought + 2000,
    end: thought + 3200,
  },
]

const sources = [
  { title: "pnpm install | pnpm.io", url: "https://pnpm.io/cli/install#--frozen-lockfile" },
  { title: "Continuous Integration | pnpm.io", url: "https://pnpm.io/continuous-integration" },
]

const sourcesAt = thought + 3300
const answerAt = sourcesAt + 1000

function ThinkingRow({ text, running }: { text: string; running: boolean }) {
  const [open, setOpen] = useState<boolean>()

  const line = (
    <TraceLine status={running ? "running" : undefined}>
      <TraceIcon>{running ? <Spinner /> : <CheckCircleIcon />}</TraceIcon>
      <TraceTitle>{running ? "Thinking" : "Thought for 3s"}</TraceTitle>
    </TraceLine>
  )

  if (text.length === 0) return line

  return (
    <TraceCollapsible open={open ?? running} onOpenChange={setOpen}>
      <TraceCollapsibleTrigger>{line}</TraceCollapsibleTrigger>
      <TraceCollapsibleContent xstyle={styles.reasoning}>{text}</TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function CommandRow({
  command,
  output,
  failed = false,
  running,
}: {
  command: string
  output: string
  failed?: boolean
  running: boolean
}) {
  if (running) {
    return (
      <TraceLine status="running">
        <TraceIcon>
          <Spinner />
        </TraceIcon>
        <TraceTitle>Running {command}</TraceTitle>
      </TraceLine>
    )
  }

  return (
    <TraceCollapsible defaultOpen={failed}>
      <TraceCollapsibleTrigger>
        <TraceLine status={failed ? "error" : undefined}>
          <TraceIcon>{failed ? <WarningCircleIcon /> : <CheckCircleIcon />}</TraceIcon>
          <TraceTitle>
            {failed ? "Failed to run" : "Ran"} {command}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <CodeBlock defaultWrap>
          <Pre xstyle={failed && styles.error}>
            <code>{output}</code>
          </Pre>
        </CodeBlock>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function SourcesRow({ running }: { running: boolean }) {
  return (
    <TraceCollapsible>
      <TraceCollapsibleTrigger>
        <TraceLine status={running ? "running" : undefined}>
          <TraceIcon>{running ? <Spinner /> : <GlobeIcon />}</TraceIcon>
          <TraceTitle>
            {running ? "Using" : "Used"} {sources.length} sources
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <Trace>
          {sources.map((source) => (
            <TraceLine
              key={source.url}
              render={<a href={source.url} target="_blank" rel="noreferrer" />}
            >
              <TraceIcon>
                <GlobeIcon />
              </TraceIcon>
              <TraceTitle>
                {source.title}
                <span {...stylex.props(states.srOnly)}> (opens in a new tab)</span>
              </TraceTitle>
              <TraceIcon>
                <ArrowUpRightIcon />
              </TraceIcon>
            </TraceLine>
          ))}
        </Trace>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

export default function TraceDemo() {
  const [run, setRun] = useState(0)
  const [time, setTime] = useState(answerAt)
  const busy = time < answerAt

  useEffect(() => {
    if (!busy) return
    const timeout = setTimeout(() => setTime((elapsed) => Math.min(elapsed + tick, answerAt)), tick)
    return () => clearTimeout(timeout)
  }, [busy, time])

  return (
    <VStack align="start" justify="between" gap={4} minHeight="18rem" xstyle={widths.sm}>
      <VStack gap={4} width="100%">
        <Trace key={run}>
          <ThinkingRow
            text={reasoning.slice(0, Math.floor(time / charMs))}
            running={time < thought}
          />
          {commands
            .filter((step) => time >= step.start)
            .map((step) => (
              <CommandRow
                key={step.command}
                command={step.command}
                output={step.output}
                failed={step.failed}
                running={time < step.end}
              />
            ))}
          {time >= sourcesAt && <SourcesRow running={busy} />}
        </Trace>
        {!busy && (
          <Text render={<p />} size="sm">
            The last commit bumped a version in package.json without updating pnpm-lock.yaml, so the
            frozen install fails. Run pnpm install locally and commit the lockfile.
          </Text>
        )}
      </VStack>
      {!busy && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setRun((count) => count + 1)
            setTime(0)
          }}
        >
          Replay
        </Button>
      )}
    </VStack>
  )
}
