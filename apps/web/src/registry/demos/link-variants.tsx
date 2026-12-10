import { Link } from "@ui/base/link"
import { Text } from "@ui/base/text"
import { HStack, VStack } from "@ui/base/stack"

export default function LinkVariants() {
  return (
    <VStack gap={4} align="center">
      <Text size="sm" render={<p />}>
        Read the <Link href="/docs/installation">installation guide</Link> first.
      </Text>
      <HStack gap={4} render={<nav aria-label="Footer" />}>
        <Link variant="muted" href="/docs/styling">
          Styling
        </Link>
        <Link variant="muted" href="/docs/layout">
          Layout
        </Link>
        <Link variant="muted" href="/docs/theming">
          Theming
        </Link>
      </HStack>
    </VStack>
  )
}
