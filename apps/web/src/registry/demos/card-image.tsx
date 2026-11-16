import * as stylex from "@stylexjs/stylex"
import { Badge } from "@ui/base/badge"
import { Button } from "@ui/base/button"
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@ui/base/card"
import { space } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  cover: { width: "100%", aspectRatio: "16 / 9", objectFit: "cover" },
  footer: { columnGap: space.s2 },
})

export default function CardImage() {
  return (
    <Card xstyle={widths.sm}>
      <img
        src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&auto=format&fit=crop&q=80"
        alt="A corridor lined with glass-walled offices"
        {...stylex.props(styles.cover)}
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">Featured</Badge>
        </CardAction>
        <CardTitle>Open lab day</CardTitle>
        <CardDescription>
          Tour the new building, meet the research groups and see work in progress.
        </CardDescription>
      </CardHeader>
      <CardFooter xstyle={styles.footer}>
        <Button>See the schedule</Button>
        <Button variant="outline">Add to calendar</Button>
      </CardFooter>
    </Card>
  )
}
