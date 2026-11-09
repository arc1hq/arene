import * as stylex from "@stylexjs/stylex"
import { Badge } from "@ui/base/badge"
import { Button } from "@ui/base/button"
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@ui/base/card"
import { space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  card: { width: "100%", maxWidth: "24rem" },
  cover: { width: "100%", aspectRatio: "16 / 9", objectFit: "cover" },
  footer: { columnGap: space.s2 },
})

export default function CardImage() {
  return (
    <Card xstyle={styles.card}>
      <img
        src="https://avatar.vercel.sh/carbon"
        alt="Event cover"
        {...stylex.props(styles.cover)}
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">Featured</Badge>
        </CardAction>
        <CardTitle>Design systems meetup</CardTitle>
        <CardDescription>
          A practical talk on component APIs, accessibility, and shipping faster.
        </CardDescription>
      </CardHeader>
      <CardFooter xstyle={styles.footer}>
        <Button>View event</Button>
        <Button variant="secondary">Add to calendar</Button>
      </CardFooter>
    </Card>
  )
}
