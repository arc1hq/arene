import { Text } from "@ui/base/text"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./text.controls"

export default function TextPlayground({ size, tone, weight }: PlaygroundValues<typeof controls>) {
  return (
    <Text
      size={size === "none" ? undefined : size}
      tone={tone === "none" ? undefined : tone}
      weight={weight === "none" ? undefined : weight}
    >
      Your changes are live on arene.style.
    </Text>
  )
}
