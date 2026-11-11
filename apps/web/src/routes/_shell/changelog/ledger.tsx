import { useState } from "react"
import { createFileRoute } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { Badge } from "@ui/base/badge"
import { HStack } from "@ui/base/stack"
import { ToggleGroup, ToggleGroupItem } from "@ui/base/toggle-group"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"
import { ChangeText } from "@/components/changelog-change"
import { changeKinds, formatReleaseDate, releases, type ChangeKind } from "@/lib/changelog"

type Filter = ChangeKind | "all"

const kindLabel = Object.fromEntries(changeKinds.map(({ value, label }) => [value, label]))

const styles = stylex.create({
  filter: { marginBlockEnd: space.s8 },
  group: { marginBlockEnd: space.s10 },
  groupHeader: {
    paddingBlockEnd: space.s2,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
  },
  groupTitle: { fontSize: text.sm, lineHeight: leading.sm, fontWeight: 500 },
  groupDate: {
    color: color.mutedForeground,
    fontSize: text.xs,
    lineHeight: leading.sm,
    fontVariantNumeric: "tabular-nums",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "5rem minmax(0, 1fr)",
    alignItems: "center",
    columnGap: space.s3,
    paddingBlock: space.s2_5,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  badge: { justifySelf: "start" },
  count: {
    color: color.mutedForeground,
    marginInlineStart: space.s1,
    fontVariantNumeric: "tabular-nums",
  },
})

export const Route = createFileRoute("/_shell/changelog/ledger")({ component: Ledger })

function Ledger() {
  const [filter, setFilter] = useState<Filter>("all")
  const all = releases.flatMap((release) => release.changes)
  const count = (kind: Filter) =>
    kind === "all" ? all.length : all.filter((change) => change.kind === kind).length

  const options: { value: Filter; label: string }[] = [
    { value: "all", label: "All" },
    ...changeKinds,
  ]

  return (
    <div>
      <ToggleGroup
        aria-label="Filter changes"
        size="sm"
        spacing={0}
        value={[filter]}
        onValueChange={(value) => setFilter((value[0] as Filter | undefined) ?? "all")}
        xstyle={styles.filter}
      >
        {options.map((option) => (
          <ToggleGroupItem key={option.value} value={option.value}>
            {option.label}
            <span {...stylex.props(styles.count)}>{count(option.value)}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      {releases.map((release) => {
        const changes = release.changes.filter(
          (change) => filter === "all" || change.kind === filter,
        )
        if (changes.length === 0) return null
        return (
          <section key={release.id} id={release.id} {...stylex.props(styles.group)}>
            <HStack align="baseline" justify="between" gap={4} xstyle={styles.groupHeader}>
              <h2 {...stylex.props(styles.groupTitle)}>{release.title}</h2>
              <time dateTime={release.date} {...stylex.props(styles.groupDate)}>
                {formatReleaseDate(release.date)}
              </time>
            </HStack>
            <ul>
              {changes.map((change) => (
                <li key={change.text} {...stylex.props(styles.row)}>
                  <Badge
                    variant={change.kind === "added" ? "secondary" : "outline"}
                    xstyle={styles.badge}
                  >
                    {kindLabel[change.kind]}
                  </Badge>
                  <span>
                    <ChangeText change={change} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
