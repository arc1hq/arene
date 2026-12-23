import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight"
import { SealCheckIcon } from "@phosphor-icons/react/dist/csr/SealCheck"
import { Badge } from "@ui/base/badge"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./badge.controls"

export default function BadgePlayground({
  variant,
  iconPosition,
}: PlaygroundValues<typeof controls>) {
  return (
    <Badge variant={variant} iconPosition={iconPosition === "none" ? undefined : iconPosition}>
      {(iconPosition === "start" || iconPosition === "both") && (
        <SealCheckIcon aria-hidden="true" />
      )}
      Peer reviewed
      {(iconPosition === "end" || iconPosition === "both") && (
        <ArrowUpRightIcon aria-hidden="true" />
      )}
    </Badge>
  )
}
