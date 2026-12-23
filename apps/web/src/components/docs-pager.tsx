import { Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft"
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight"
import { buttonStyles } from "@ui/base/button"
import { HStack } from "@ui/base/stack"
import { states } from "@ui/theme/states"
import { color, space } from "@ui/theme/tokens.stylex"
import type { DocMeta } from "@/lib/docs"

const styles = stylex.create({
  nav: {
    marginBlockStart: space.s16,
    paddingBlockStart: space.s4,
    borderBlockStartWidth: 1,
    borderBlockStartStyle: "solid",
  },
  link: { minWidth: 0, color: { default: color.mutedForeground, ":hover": color.foreground } },
  prev: { marginInlineStart: `calc(-1 * ${space.s2})` },
  next: { marginInlineStart: "auto", marginInlineEnd: `calc(-1 * ${space.s2})` },
  title: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
})

function PagerLink({ doc, direction }: { doc: DocMeta; direction: "previous" | "next" }) {
  const next = direction === "next"
  const sx = stylex.props(
    buttonStyles.base,
    buttonStyles.variants.ghost,
    buttonStyles.sizes.default,
    next ? buttonStyles.iconEnd.default : buttonStyles.iconStart.default,
    styles.link,
    next ? styles.next : styles.prev,
  )

  return (
    <Link
      to="/docs/$"
      params={{ _splat: doc.slug }}
      {...sx}
      className={clsx("arene-icons", sx.className)}
    >
      {!next && <ArrowLeftIcon aria-hidden="true" />}
      <span {...stylex.props(states.srOnly)}>{next ? "Next page:" : "Previous page:"}</span>
      <span {...stylex.props(styles.title)}>{doc.title}</span>
      {next && <ArrowRightIcon aria-hidden="true" />}
    </Link>
  )
}

export function DocsPager({ prev, next }: { prev?: DocMeta; next?: DocMeta }) {
  if (!prev && !next) return null

  return (
    <HStack render={<nav aria-label="Pages" />} align="center" gap={4} xstyle={styles.nav}>
      {prev && <PagerLink doc={prev} direction="previous" />}
      {next && <PagerLink doc={next} direction="next" />}
    </HStack>
  )
}
