import type { ReactNode } from "react"
import type { TOCItemType } from "fumadocs-core/toc"
import * as stylex from "@stylexjs/stylex"
import { space } from "@ui/theme/tokens.stylex"
import { DocsToc } from "@/components/docs-toc"
import { shellQuery } from "@/styles/tokens.stylex"

const styles = stylex.create({
  body: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [shellQuery.toc]: "minmax(0, 1fr) 13rem" },
    columnGap: space.s12,
  },
  toc: { display: { default: "none", [shellQuery.toc]: "block" } },
})

export function ArticleLayout({ children, toc }: { children: ReactNode; toc: TOCItemType[] }) {
  return (
    <div {...stylex.props(styles.body)}>
      {children}
      <div {...stylex.props(styles.toc)}>
        <DocsToc items={toc} />
      </div>
    </div>
  )
}
