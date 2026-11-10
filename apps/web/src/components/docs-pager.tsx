import { Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { color, duration, ease, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import type { DocMeta } from "@/lib/docs"

const styles = stylex.create({
  nav: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: space.s3,
    marginBlockStart: space.s16,
  },
  card: {
    display: "flex",
    flexDirection: "column",
    gap: space.s1,
    minWidth: 0,
    paddingInline: space.s4,
    paddingBlock: space.s3,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
    backgroundColor: { default: null, ":hover": color.itemHighlightBg },
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: 2,
    outlineColor: color.ring,
    transitionProperty: "background-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  next: { gridColumnStart: "2", alignItems: "flex-end", textAlign: "end" },
  label: {
    display: "flex",
    alignItems: "center",
    gap: space.s1,
    color: color.mutedForeground,
    fontSize: text.xs,
    lineHeight: leading.xs,
    "--carbon-icon-size": space.s3,
  },
  title: {
    maxWidth: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
  },
})

export function DocsPager({ prev, next }: { prev?: DocMeta; next?: DocMeta }) {
  if (!prev && !next) return null
  const card = (end: boolean) => {
    const sx = stylex.props(styles.card, end && styles.next)
    return { ...sx, className: clsx("carbon-icons", sx.className) }
  }

  return (
    <nav aria-label="Pages" {...stylex.props(styles.nav)}>
      {prev && (
        <Link to="/docs/$" params={{ _splat: prev.slug }} {...card(false)}>
          <span {...stylex.props(styles.label)}>
            <ArrowLeftIcon aria-hidden="true" />
            Previous
          </span>
          <span {...stylex.props(styles.title)}>{prev.title}</span>
        </Link>
      )}
      {next && (
        <Link to="/docs/$" params={{ _splat: next.slug }} {...card(true)}>
          <span {...stylex.props(styles.label)}>
            Next
            <ArrowRightIcon aria-hidden="true" />
          </span>
          <span {...stylex.props(styles.title)}>{next.title}</span>
        </Link>
      )}
    </nav>
  )
}
