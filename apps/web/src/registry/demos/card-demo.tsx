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

const styles = stylex.create({
  card: { width: "100%", maxWidth: "24rem" },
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
    <Card xstyle={styles.card}>
      <CardHeader>
        <CardTitle>Scheduled reports</CardTitle>
        <CardDescription>Weekly snapshots. No more manual exports.</CardDescription>
        <CardAction>
          <Badge variant="secondary">Beta</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <VStack gap={2}>
          <HStack gap={2}>
            <CaretRightIcon aria-hidden="true" {...stylex.props(styles.chevron)} />
            <span>Choose a schedule, daily or weekly.</span>
          </HStack>
          <HStack gap={2}>
            <CaretRightIcon aria-hidden="true" {...stylex.props(styles.chevron)} />
            <span>Send to channels or specific teammates.</span>
          </HStack>
          <HStack gap={2}>
            <CaretRightIcon aria-hidden="true" {...stylex.props(styles.chevron)} />
            <span>Include charts, tables, and key metrics.</span>
          </HStack>
        </VStack>
      </CardContent>
      <CardFooter xstyle={styles.footer}>
        <Button>Set up scheduled reports</Button>
        <Button variant="outline">See what&apos;s new</Button>
      </CardFooter>
    </Card>
  )
}
