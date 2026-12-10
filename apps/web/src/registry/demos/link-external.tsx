import { Link } from "@ui/base/link"
import { Text } from "@ui/base/text"

export default function LinkExternal() {
  return (
    <Text size="sm" render={<p />}>
      Every part wraps a{" "}
      <Link href="https://base-ui.com" external>
        Base UI
      </Link>{" "}
      primitive.
    </Text>
  )
}
