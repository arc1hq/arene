import { Trace, TraceDescription, TraceIcon, TraceLine, TraceTitle } from "@ui/base/trace"
import { widths } from "@ui/theme/widths"
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/csr/MagnifyingGlass"
import { PencilSimpleIcon } from "@phosphor-icons/react/dist/csr/PencilSimple"
import { TerminalIcon } from "@phosphor-icons/react/dist/csr/Terminal"

export default function TraceDescriptionDemo() {
  return (
    <Trace xstyle={widths.sm}>
      <TraceLine>
        <TraceIcon>
          <PencilSimpleIcon />
        </TraceIcon>
        <TraceTitle>Edited apps/web/src/features/events/format-event-date.ts</TraceTitle>
        <TraceDescription>+9 −3</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <TerminalIcon />
        </TraceIcon>
        <TraceTitle>Ran npx vitest run</TraceTitle>
        <TraceDescription>6s</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <MagnifyingGlassIcon />
        </TraceIcon>
        <TraceTitle>Searched for toLocaleDateString</TraceTitle>
        <TraceDescription>5 results</TraceDescription>
      </TraceLine>
    </Trace>
  )
}
