import * as stylex from "@stylexjs/stylex"
import { AspectRatio } from "@ui/base/aspect-ratio"
import { color, radius } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  frame: { overflow: "hidden", borderRadius: radius.xl, backgroundColor: color.muted },
  image: { width: "100%", height: "100%", objectFit: "cover" },
})

export default function AspectRatioDemo() {
  return (
    <AspectRatio ratio={16 / 9} xstyle={[widths.md, styles.frame]}>
      <img
        src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&auto=format&fit=crop&q=80"
        alt="A corridor lined with glass-walled offices"
        {...stylex.props(styles.image)}
      />
    </AspectRatio>
  )
}
