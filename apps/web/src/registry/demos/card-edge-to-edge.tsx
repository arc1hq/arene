import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@ui/base/card"
import { VStack } from "@ui/base/stack"
import { leading, radius, space } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  content: { marginBlockEnd: `calc(${radius.xl} - var(--carbon-card-spacing))` },
  panel: {
    marginInline: "calc(-1 * var(--carbon-card-spacing))",
    paddingInline: "var(--carbon-card-spacing)",
    paddingBlock: space.s4,
    maxHeight: "12rem",
    overflowY: "auto",
    borderBlockStartWidth: 1,
    borderBlockStartStyle: "solid",
    lineHeight: leading.base,
  },
  footer: { justifyContent: "flex-end", columnGap: space.s2 },
})

export default function CardEdgeToEdge() {
  return (
    <Card xstyle={widths.sm}>
      <CardHeader>
        <CardTitle>Data sharing agreement</CardTitle>
        <CardDescription>Read the agreement before you join the study.</CardDescription>
      </CardHeader>
      <CardContent xstyle={styles.content}>
        <VStack gap={4} xstyle={styles.panel}>
          <p>
            This agreement covers the survey data held by the Noether Group, including raw
            responses, derived tables and the notebooks that analyse them.
          </p>
          <p>
            You may use the data only for the study named in your application. Do not copy it to
            another workspace or share it with anyone outside the study.
          </p>
          <p>
            Publications that use the data must cite the dataset by its DOI. Send a draft to the
            data steward at least two weeks before you submit it.
          </p>
        </VStack>
      </CardContent>
      <CardFooter xstyle={styles.footer}>
        <Button variant="outline">Decline</Button>
        <Button>Accept</Button>
      </CardFooter>
    </Card>
  )
}
