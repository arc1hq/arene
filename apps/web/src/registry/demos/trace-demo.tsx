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
  error: { color: color.destructiveInk },
})

const reasoning =
  "The date test passes on my machine and fails in CI. CI runs in UTC, so the formatter may depend on the local time zone. I should check the last change to the formatter, then run the test in UTC."

const tick = 50
const charMs = 15
const thought = reasoning.length * charMs

const commands = [
  {
    command: "git log --oneline -1 -- src/lib/format-date.ts",
    output: "3f2c1ab Show event times in the local zone",
    start: thought + 200,
    end: thought + 900,
  },
  {
    command: "npx vitest run src/lib/format-date.test.ts",
    output: " ✓ src/lib/format-date.test.ts (4 tests) 9ms\n Test Files  1 passed (1)",
    start: thought + 1000,
    end: thought + 1900,
  },
  {
    command: "TZ=UTC npx vitest run src/lib/format-date.test.ts",
    output:
      " FAIL  src/lib/format-date.test.ts > formatDate > keeps the day of an evening event\nAssertionError: expected 'Mar 4' to be 'Mar 3'",
    failed: true,
    start: thought + 2000,
    end: thought + 3200,
  },
]

const sources = [
  {
    title: "Intl.DateTimeFormat | MDN",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat",
  },
  { title: "Getting Started | vitest.dev", url: "https://vitest.dev/guide/" },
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
            {failed ? "Error running" : "Ran"} {command}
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
            The formatter uses the machine's time zone, so in UTC an evening event moves to the next
            day. Pass the event's time zone to Intl.DateTimeFormat and the test passes in CI too.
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
