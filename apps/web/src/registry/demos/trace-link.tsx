/* oxlint-disable jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label */
import * as stylex from "@stylexjs/stylex"
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@ui/base/trace"
import { states } from "@ui/theme/states"
import { widths } from "@ui/theme/widths"
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { FileTextIcon } from "@phosphor-icons/react/dist/csr/FileText"
import { GlobeIcon } from "@phosphor-icons/react/dist/csr/Globe"

export default function TraceLink() {
  return (
    <Trace xstyle={widths.sm}>
      <TraceLine render={<a href="#link" />}>
        <TraceIcon>
          <FileTextIcon />
        </TraceIcon>
        <TraceTitle>Read apps/web/src/lib/docs.ts</TraceTitle>
        <TraceIcon>
          <CaretRightIcon />
        </TraceIcon>
      </TraceLine>
      <TraceLine
        render={
          <a
            href="https://docs.astro.build/en/install-and-setup/"
            target="_blank"
            rel="noreferrer"
          />
        }
      >
        <TraceIcon>
          <GlobeIcon />
        </TraceIcon>
        <TraceTitle>
          Install Astro | docs.astro.build
          <span {...stylex.props(states.srOnly)}> (opens in a new tab)</span>
        </TraceTitle>
        <TraceIcon>
          <ArrowUpRightIcon />
        </TraceIcon>
      </TraceLine>
    </Trace>
  )
}
