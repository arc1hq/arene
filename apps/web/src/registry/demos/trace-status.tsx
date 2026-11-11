import { Spinner } from "@ui/base/spinner"
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@ui/base/trace"
import { widths } from "@ui/theme/widths"
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle"
import { CircleIcon } from "@phosphor-icons/react/dist/csr/Circle"
import { WarningCircleIcon } from "@phosphor-icons/react/dist/csr/WarningCircle"

export default function TraceStatus() {
  return (
    <Trace xstyle={widths.sm}>
      <TraceLine>
        <TraceIcon>
          <CheckCircleIcon />
        </TraceIcon>
        <TraceTitle>Ran pnpm install</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <WarningCircleIcon />
        </TraceIcon>
        <TraceTitle>Failed to run pnpm lint</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <Spinner />
        </TraceIcon>
        <TraceTitle>Running pnpm build</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <CircleIcon />
        </TraceIcon>
        <TraceTitle>Run pnpm test</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
