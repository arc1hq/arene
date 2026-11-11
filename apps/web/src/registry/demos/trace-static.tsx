import { Trace, TraceIcon, TraceLine, TraceTitle } from "@ui/base/trace"
import { widths } from "@ui/theme/widths"
import { GitBranchIcon } from "@phosphor-icons/react/dist/csr/GitBranch"

export default function TraceStatic() {
  return (
    <Trace xstyle={widths.sm}>
      <TraceLine>
        <TraceIcon>
          <GitBranchIcon />
        </TraceIcon>
        <TraceTitle>Created branch fix/frozen-lockfile</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
