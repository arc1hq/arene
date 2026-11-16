import * as stylex from "@stylexjs/stylex"
import { ScrollArea, ScrollBar } from "@ui/base/scroll-area"
import { HStack } from "@ui/base/stack"
import { color, leading, radius, space, text, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  area: {
    width: "100%",
    maxWidth: width.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: "solid",
    whiteSpace: "nowrap",
  },
  row: { width: "max-content" },
  figure: { flexShrink: 0 },
  frame: { overflow: "hidden", borderRadius: radius.md },
  image: { display: "block", aspectRatio: "3 / 4", objectFit: "cover" },
  caption: {
    paddingBlockStart: space.s2,
    fontSize: text.xs,
    lineHeight: leading.xs,
    color: color.mutedForeground,
  },
})

const photos = [
  {
    title: "Bicycle on a wet street",
    alt: "A bicycle leaning against a wall on a wet, narrow street",
    src: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?auto=format&fit=crop&w=300&q=80",
  },
  {
    title: "Stairs to a curved roof",
    alt: "A wide stairway rising to a curved concrete roof",
    src: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?auto=format&fit=crop&w=300&q=80",
  },
  {
    title: "Faceted glass facade",
    alt: "A building facade of angled glass and stone panels",
    src: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?auto=format&fit=crop&w=300&q=80",
  },
]

export default function ScrollAreaHorizontal() {
  return (
    <ScrollArea xstyle={styles.area}>
      <HStack gap={4} padding={4} xstyle={styles.row}>
        {photos.map((photo) => (
          <figure key={photo.title} {...stylex.props(styles.figure)}>
            <div {...stylex.props(styles.frame)}>
              <img
                src={photo.src}
                alt={photo.alt}
                width={300}
                height={400}
                {...stylex.props(styles.image)}
              />
            </div>
            <figcaption {...stylex.props(styles.caption)}>{photo.title}</figcaption>
          </figure>
        ))}
      </HStack>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}
