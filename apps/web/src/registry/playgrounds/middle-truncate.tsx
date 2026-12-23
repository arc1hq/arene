import { MiddleTruncate } from "@ui/base/middle-truncate"
import { Text } from "@ui/base/text"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./middle-truncate.controls"

export default function MiddleTruncatePlayground({
  children,
  end,
}: PlaygroundValues<typeof controls>) {
  return (
    <Text render={<p />} size="sm" xstyle={widths.narrow}>
      <MiddleTruncate end={end}>{children}</MiddleTruncate>
    </Text>
  )
}
