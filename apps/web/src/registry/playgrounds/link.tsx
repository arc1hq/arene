import { Link } from "@ui/base/link"
import { Text } from "@ui/base/text"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./link.controls"

export default function LinkPlayground(props: PlaygroundValues<typeof controls>) {
  if (props.external) {
    return (
      <Text size="sm" xstyle={widths.sm} render={<p />}>
        Each part wraps a primitive. See{" "}
        <Link href="https://base-ui.com" {...props}>
          Base UI
        </Link>{" "}
        for the props it takes.
      </Text>
    )
  }

  return (
    <Text size="sm" xstyle={widths.sm} render={<p />}>
      Every component reads its colours from the token layer. See{" "}
      <Link href="/docs/theming" {...props}>
        Theming
      </Link>{" "}
      to change them for the whole app.
    </Text>
  )
}
