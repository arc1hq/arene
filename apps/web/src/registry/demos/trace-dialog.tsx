/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
import * as stylex from "@stylexjs/stylex"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/base/dialog"
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@ui/base/trace"
import { states } from "@ui/theme/states"
import { widths } from "@ui/theme/widths"
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { GlobeIcon } from "@phosphor-icons/react/dist/csr/Globe"

const results = [
  {
    title: "Intl.DateTimeFormat | MDN",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat",
  },
  {
    title: "Date | MDN",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date",
  },
  { title: "Command-line API | nodejs.org", url: "https://nodejs.org/api/cli.html" },
]

export default function TraceDialog() {
  return (
    <Trace xstyle={widths.sm}>
      <Dialog>
        <TraceLine render={<DialogTrigger />}>
          <TraceIcon>
            <GlobeIcon />
          </TraceIcon>
          <TraceTitle>Searched the web for time zone handling</TraceTitle>
          <TraceIcon>
            <CaretRightIcon />
          </TraceIcon>
        </TraceLine>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Searched the web for time zone handling</DialogTitle>
            <DialogDescription>The response cites these three pages.</DialogDescription>
          </DialogHeader>
          <Trace>
            {results.map((result) => (
              <TraceLine
                key={result.url}
                render={<a href={result.url} target="_blank" rel="noreferrer" />}
              >
                <TraceIcon>
                  <GlobeIcon />
                </TraceIcon>
                <TraceTitle>
                  {result.title}
                  <span {...stylex.props(states.srOnly)}> (opens in a new tab)</span>
                </TraceTitle>
                <TraceIcon>
                  <ArrowUpRightIcon />
                </TraceIcon>
              </TraceLine>
            ))}
          </Trace>
        </DialogContent>
      </Dialog>
    </Trace>
  )
}
