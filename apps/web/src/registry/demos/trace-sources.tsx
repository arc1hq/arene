/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
import * as stylex from "@stylexjs/stylex"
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
import { widths } from "@ui/theme/widths"
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight"
import { GlobeIcon } from "@phosphor-icons/react/dist/csr/Globe"

const sources = [
  {
    title: "Intl.DateTimeFormat | MDN",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat",
  },
  {
    title: "Getting Started | vitest.dev",
    href: "https://vitest.dev/guide/",
  },
  {
    title: "Command-line API | nodejs.org",
    href: "https://nodejs.org/api/cli.html",
  },
]

export default function TraceSources() {
  return (
    <TraceCollapsible defaultOpen xstyle={widths.sm}>
      <TraceCollapsibleTrigger>
        <TraceLine>
          <TraceIcon>
            <GlobeIcon />
          </TraceIcon>
          <TraceTitle>Used {sources.length} sources</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <Trace>
          {sources.map((source) => (
            <TraceLine
              key={source.href}
              render={<a href={source.href} target="_blank" rel="noreferrer" />}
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
