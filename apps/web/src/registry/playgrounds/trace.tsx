import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle"
import { CircleIcon } from "@phosphor-icons/react/dist/csr/Circle"
import { WarningCircleIcon } from "@phosphor-icons/react/dist/csr/WarningCircle"
import { Spinner } from "@ui/base/spinner"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@ui/base/trace"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./trace.controls"

const lines = {
  none: {
    icon: <CheckCircleIcon />,
    title: "Ran npx vitest run",
    detail: "All 24 tests passed.",
  },
  running: {
    icon: <Spinner />,
    title: "Running npx vitest run",
    detail: "18 of 24 tests done.",
  },
  error: {
    icon: <WarningCircleIcon />,
    title: "Error running npx vitest run",
    detail: "1 of 24 tests failed.",
  },
  pending: {
    icon: <CircleIcon />,
    title: "Run npx vitest run",
    detail: "Starts after the type check.",
  },
}

export default function TracePlayground({
  status,
  defaultOpen,
}: PlaygroundValues<typeof controls>) {
  const { icon, title, detail } = lines[status]

  return (
    <Trace xstyle={widths.xs}>
      <TraceCollapsible key={String(defaultOpen)} defaultOpen={defaultOpen}>
        <TraceCollapsibleTrigger>
          <TraceLine status={status === "none" ? undefined : status}>
            <TraceIcon>{icon}</TraceIcon>
            <TraceTitle>{title}</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>{detail}</TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  )
}
