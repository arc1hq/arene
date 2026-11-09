import * as stylex from "@stylexjs/stylex"
import { Card, CardContent, CardHeader } from "@ui/base/card"
import { Skeleton } from "@ui/base/skeleton"
import { space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  card: { width: "100%", maxWidth: "20rem" },
  title: { width: "66.667%", height: space.s4 },
  description: { width: "50%", height: space.s4 },
  media: { width: "100%", aspectRatio: "16 / 9" },
})

export default function SkeletonCard() {
  return (
    <Card xstyle={styles.card}>
      <CardHeader>
        <Skeleton xstyle={styles.title} />
        <Skeleton xstyle={styles.description} />
      </CardHeader>
      <CardContent>
        <Skeleton xstyle={styles.media} />
      </CardContent>
    </Card>
  )
}
