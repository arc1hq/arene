import * as stylex from "@stylexjs/stylex"
import { ImageZoom } from "@ui/base/image-zoom"
import { radius } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  image: { display: "block", height: "auto", borderRadius: radius.xl },
})

export default function ImageZoomDemo() {
  return (
    <ImageZoom
      src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600&auto=format&fit=crop&q=80"
      alt="A corridor lined with glass-walled offices"
      width={1600}
      height={1067}
      xstyle={[widths.md, styles.image]}
    />
  )
}
