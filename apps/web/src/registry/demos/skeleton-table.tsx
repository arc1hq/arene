import * as stylex from "@stylexjs/stylex"
import { Skeleton } from "@ui/base/skeleton"
import { HStack, VStack } from "@ui/base/stack"
import { space } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  root: { width: "100%", maxWidth: "24rem" },
  name: { flexGrow: 1, height: space.s4 },
  status: { width: "6rem", height: space.s4 },
  amount: { width: "5rem", height: space.s4 },
})

export default function SkeletonTable() {
  return (
    <VStack gap={2} xstyle={styles.root}>
      {Array.from({ length: 5 }).map((_, index) => (
        <HStack gap={4} key={index}>
          <Skeleton xstyle={styles.name} />
          <Skeleton xstyle={styles.status} />
          <Skeleton xstyle={styles.amount} />
        </HStack>
      ))}
    </VStack>
  )
}
