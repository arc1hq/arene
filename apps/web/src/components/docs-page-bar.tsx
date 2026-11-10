import { AnchorProvider, useActiveAnchor, type TOCItemType } from "fumadocs-core/toc"
import * as stylex from "@stylexjs/stylex"
import { CaretDownIcon } from "@phosphor-icons/react/dist/csr/CaretDown"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@ui/base/breadcrumb"
import { Button } from "@ui/base/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from "@ui/base/dropdown-menu"
import { color, layer, radius, space } from "@ui/theme/tokens.stylex"
import { states } from "@ui/theme/states"
import { shell, shellQuery } from "@/styles/tokens.stylex"

const styles = stylex.create({
  bar: {
    position: "sticky",
    top: `calc(${shell.headerHeight} + ${space.s2})`,
    zIndex: layer.sticky,
    display: { default: "flex", [shellQuery.toc]: "none" },
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.s2,
    height: space.s10,
    marginBlockEnd: space.s6,
    paddingInlineStart: space.s3,
    paddingInlineEnd: space.s1,
    borderRadius: radius.xl,
  },
  crumbs: { minWidth: 0, overflow: "hidden" },
  list: { flexWrap: "nowrap", whiteSpace: "nowrap" },
  page: { overflow: "hidden", textOverflow: "ellipsis", fontWeight: 500 },
  trigger: { minWidth: 0, maxWidth: "14rem", color: color.mutedForeground },
  label: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  depth3: { paddingInlineStart: space.s5 },
  depth4: { paddingInlineStart: space.s8 },
})

export function DocsPageBar({
  group,
  title,
  toc,
}: {
  group?: string
  title: string
  toc: TOCItemType[]
}) {
  return (
    <div data-slot="page-bar" {...stylex.props(states.popupSurface, styles.bar)}>
      <Breadcrumb xstyle={styles.crumbs}>
        <BreadcrumbList xstyle={styles.list}>
          {group && (
            <>
              <BreadcrumbItem>{group}</BreadcrumbItem>
              <BreadcrumbSeparator />
            </>
          )}
          <BreadcrumbItem xstyle={styles.crumbs}>
            <BreadcrumbPage xstyle={styles.page}>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {toc.length > 0 && (
        <AnchorProvider toc={toc}>
          <SectionMenu toc={toc} />
        </AnchorProvider>
      )}
    </div>
  )
}

function SectionMenu({ toc }: { toc: TOCItemType[] }) {
  const active = useActiveAnchor()
  const current = toc.find((item) => item.url === `#${active}`)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="sm" iconPosition="end" xstyle={styles.trigger} />}
      >
        <span {...stylex.props(styles.label)}>{current?.title ?? "On this page"}</span>
        <CaretDownIcon aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {toc.map((item) => (
          <DropdownMenuLinkItem
            key={item.url}
            href={item.url}
            closeOnClick
            xstyle={[item.depth === 3 && styles.depth3, item.depth >= 4 && styles.depth4]}
          >
            {item.title}
          </DropdownMenuLinkItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
