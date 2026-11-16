import * as stylex from "@stylexjs/stylex"
import { Badge } from "@ui/base/badge"
import { Button } from "@ui/base/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@ui/base/card"
import { HStack, VStack } from "@ui/base/stack"
import { color, space } from "@ui/theme/tokens.stylex"
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  footer: { flexDirection: "column", rowGap: space.s2, alignItems: "stretch" },
  chevron: {
    width: space.s4,
    height: space.s4,
    flexShrink: 0,
    marginBlockStart: space.s0_5,
    color: color.mutedForeground,
  },
})

export default function CardDemo() {
  return (
    <Card xstyle={widths.sm}>
      <CardHeader>
        <CardTitle>Nightly benchmarks</CardTitle>
        <CardDescription>
          The main branch, timed each night against the last release.
        </CardDescription>
        <CardAction>
          <Badge variant="secondary">Beta</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <VStack gap={2}>
          <HStack gap={2}>
            <CaretRightIcon aria-hidden="true" {...stylex.props(styles.chevron)} />
            <span>Runs the suite at 02:00 on the main branch.</span>
          </HStack>
          <HStack gap={2}>
            <CaretRightIcon aria-hidden="true" {...stylex.props(styles.chevron)} />
            <span>Flags any test that slows down by 5% or more.</span>
          </HStack>
          <HStack gap={2}>
            <CaretRightIcon aria-hidden="true" {...stylex.props(styles.chevron)} />
            <span>Posts a chart of the last 30 runs to the team.</span>
          </HStack>
        </VStack>
      </CardContent>
      <CardFooter xstyle={styles.footer}>
        <Button>Turn on benchmarks</Button>
        <Button variant="outline">Read the setup guide</Button>
      </CardFooter>
    </Card>
  )
}
