import type { ReactNode } from "react"
import type { TOCItemType } from "fumadocs-core/toc"
import * as stylex from "@stylexjs/stylex"
import { space } from "@ui/theme/tokens.stylex"
import { DocsToc } from "@/components/docs-toc"
import { shellQuery } from "@/styles/tokens.stylex"

const styles = stylex.create({
  body: { position: "relative", minWidth: 0 },
  toc: {
    display: { default: "none", [shellQuery.gutters]: "block" },
    position: "absolute",
    insetInlineStart: `calc(100% + ${space.s12})`,
    top: 0,
    bottom: 0,
  },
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
