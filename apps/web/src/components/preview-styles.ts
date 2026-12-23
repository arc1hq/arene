import * as stylex from "@stylexjs/stylex"
import { color, radius, space } from "@ui/theme/tokens.stylex"

export const previewStyles = stylex.create({
  card: { marginBlock: space.s6, overflow: "hidden", "--arene-tray-radius": radius.xl2 },
  stage: {
    display: "flex",
    minHeight: "18rem",
    flexWrap: "wrap",
    padding: space.s8,
    "--arene-avatar-cutout": color.surfaceContainer,
  },
  tall: { minHeight: "28rem" },
  block: {
    height: "28rem",
    flexWrap: "nowrap",
    alignItems: "stretch",
    padding: 0,
    overflow: "hidden",
    contain: "layout",
  },
})

export const previewAlignments = stylex.create({
  center: { alignItems: "center", justifyContent: "center" },
  start: { alignItems: "center", justifyContent: "flex-start" },
  end: { alignItems: "center", justifyContent: "flex-end" },
})
