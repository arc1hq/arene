import * as stylex from "@stylexjs/stylex"
import { ImageZoom } from "@ui/base/image-zoom"
import { radius } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  image: { display: "block", height: "auto", borderRadius: radius.xl },
})

export default function ImageZoomZoomed() {
  return (
    <ImageZoom
      src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=480&auto=format&fit=crop&q=60"
      alt="A laptop on a long desk by a window"
      width={480}
      height={320}
      zoomInProps={{
        src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=2400&auto=format&fit=crop&q=80",
      }}
      xstyle={[widths.xs, styles.image]}
    />
  )
}
