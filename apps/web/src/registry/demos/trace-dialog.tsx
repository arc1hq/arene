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
  { title: "Caching build outputs", url: "https://nextjs.org/docs/app/guides/caching" },
  {
    title: "Image optimization reference",
    url: "https://nextjs.org/docs/app/api-reference/components/image",
  },
  { title: "Deploy hooks and cache keys", url: "https://vercel.com/docs/deploy-hooks" },
]

export default function TraceDialog() {
  return (
    <Trace xstyle={widths.sm}>
      <Dialog>
        <TraceLine render={<DialogTrigger />}>
          <TraceIcon>
            <GlobeIcon />
          </TraceIcon>
          <TraceTitle>Searched the web for cache keys</TraceTitle>
          <TraceIcon>
            <CaretRightIcon />
          </TraceIcon>
        </TraceLine>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Searched the web for cache keys</DialogTitle>
            <DialogDescription>Three results were used in the response.</DialogDescription>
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
