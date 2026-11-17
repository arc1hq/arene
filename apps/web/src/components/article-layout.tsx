import type { ReactNode } from "react"
import type { TOCItemType } from "fumadocs-core/toc"
import * as stylex from "@stylexjs/stylex"
import { space, width } from "@ui/theme/tokens.stylex"
import { DocsToc } from "@/components/docs-toc"
import { shellQuery } from "@/styles/tokens.stylex"

const COLUMN = `calc(${width.xl3} - 2 * ${space.s6})`
const TOC = "13rem"

const styles = stylex.create({
  body: {
    display: "grid",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      [shellQuery.toc]: `minmax(0, 3fr) ${COLUMN} minmax(calc(${TOC} + ${space.s12}), 4fr)`,
    },
  },
  column: { minWidth: 0, gridColumn: { default: "1", [shellQuery.toc]: "2" } },
  toc: {
    display: { default: "none", [shellQuery.toc]: "block" },
    gridColumn: "3",
    width: TOC,
    marginInlineStart: `min(${space.s16}, calc(100% - ${TOC}))`,
  },
})

export function ArticleLayout({ children, toc }: { children: ReactNode; toc: TOCItemType[] }) {
  return (
    <div {...stylex.props(styles.body)}>
      <div {...stylex.props(styles.column)}>{children}</div>
      <div {...stylex.props(styles.toc)}>
        <DocsToc items={toc} />
      </div>
    </div>
  )
}
