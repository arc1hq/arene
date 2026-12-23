import * as stylex from "@stylexjs/stylex"
import { VStack } from "@ui/base/stack"
import { color, leading, line, radius, space, text } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  list: { width: "100%", maxWidth: "24rem" },
  level: {
    display: "flex",
    alignItems: "center",
    height: space.s10,
    paddingInline: space.s3,
    borderRadius: radius.lg,
    boxShadow: `inset 0 0 0 ${line.hairline} ${color.border}`,
    color: color.foreground,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
})

const levels = stylex.create({
  surfaceContainerHighest: { backgroundColor: color.surfaceContainerHighest },
  surfaceContainerHigh: { backgroundColor: color.surfaceContainerHigh },
  surfaceContainer: { backgroundColor: color.surfaceContainer },
  surface: { backgroundColor: color.surface },
  surfaceContainerLow: { backgroundColor: color.surfaceContainerLow },
  surfaceContainerLowest: { backgroundColor: color.surfaceContainerLowest },
})

const names = [
  "surfaceContainerHighest",
  "surfaceContainerHigh",
  "surfaceContainer",
  "surface",
  "surfaceContainerLow",
  "surfaceContainerLowest",
] as const

export default function ColorSurfaces() {
  return (
    <VStack gap={1} xstyle={styles.list}>
      {names.map((name) => (
        <div key={name} {...stylex.props(styles.level, levels[name])}>
          {name}
        </div>
      ))}
    </VStack>
  )
}
