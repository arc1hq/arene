import { Link } from "@ui/base/link"
import { Text } from "@ui/base/text"
import { widths } from "@ui/theme/widths"

export default function LinkDemo() {
  return (
    <Text size="sm" xstyle={widths.sm} render={<p />}>
      Every component reads its colours from the token layer. See{" "}
      <Link href="/docs/theming">Theming</Link> to change them for the whole app.
    </Text>
  )
}
