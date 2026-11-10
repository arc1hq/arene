import * as stylex from "@stylexjs/stylex"
import { Container } from "@ui/base/container"
import { VStack } from "@ui/base/stack"
import { color, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  column: { backgroundColor: color.muted, borderRadius: radius.md, paddingBlock: space.s2 },
  content: {
    backgroundColor: color.background,
    borderRadius: radius.sm,
    paddingInline: space.s3,
    paddingBlock: space.s1_5,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
})

export default function ContainerSize() {
  return (
    <VStack gap={3} width="100%">
      <Container size="narrow" xstyle={styles.column}>
        <div {...stylex.props(styles.content)}>narrow, 12rem</div>
      </Container>
      <Container size="xs" xstyle={styles.column}>
        <div {...stylex.props(styles.content)}>xs, 20rem</div>
      </Container>
      <Container size="sm" xstyle={styles.column}>
        <div {...stylex.props(styles.content)}>sm, 24rem</div>
      </Container>
      <Container size="md" xstyle={styles.column}>
        <div {...stylex.props(styles.content)}>md, 28rem</div>
      </Container>
      <Container size="lg" xstyle={styles.column}>
        <div {...stylex.props(styles.content)}>lg, 32rem</div>
      </Container>
      <Container size="xl3" xstyle={styles.column}>
        <div {...stylex.props(styles.content)}>xl3, 48rem</div>
      </Container>
    </VStack>
  )
}
