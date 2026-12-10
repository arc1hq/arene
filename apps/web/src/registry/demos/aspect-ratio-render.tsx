import * as stylex from "@stylexjs/stylex"
import { AspectRatio } from "@ui/base/aspect-ratio"
import { color, radius } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  video: {
    display: "block",
    borderRadius: radius.xl,
    backgroundColor: color.muted,
    objectFit: "cover",
  },
})

export default function AspectRatioRender() {
  return (
    <AspectRatio
      ratio={4 / 3}
      xstyle={[widths.xs, styles.video]}
      render={
        <img
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&auto=format&fit=crop&q=80"
          alt="A laptop on a long desk by a window"
        />
      }
    />
  )
}
