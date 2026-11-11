import type { ComponentType } from "react"
import { createFileRoute } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { Heading } from "@ui/base/heading"
import { VStack } from "@ui/base/stack"
import { color, leading, space, text } from "@ui/theme/tokens.stylex"
import { ArticleLayout } from "@/components/article-layout"
import { ChangeText } from "@/components/changelog-change"
import { ComponentPreview } from "@/components/component-preview"
import { changeKinds, formatReleaseDate, releases } from "@/lib/changelog"
import BubbleDemo from "@/registry/demos/bubble-demo"
import ButtonVariants from "@/registry/demos/button-variants"
import CalendarDemo from "@/registry/demos/calendar-demo"
import { shell } from "@/styles/tokens.stylex"

const previews: Record<string, { name: string; component: ComponentType }> = {
  "2026-11-11": { name: "bubble-demo", component: BubbleDemo },
  "2026-11-10": { name: "calendar-demo", component: CalendarDemo },
  "2026-11-09": { name: "button-variants", component: ButtonVariants },
}

const kindLabel = Object.fromEntries(changeKinds.map(({ value, label }) => [value, label]))

const styles = stylex.create({
  feed: { minWidth: 0 },
  release: {
    paddingBlockEnd: space.s16,
    scrollMarginTop: `calc(${shell.headerHeight} + ${space.s6})`,
  },
  date: {
    color: color.mutedForeground,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
  },
  summary: {
    maxInlineSize: "34em",
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    textWrap: "pretty",
  },
  preview: { marginBlock: space.s0 },
  list: {
    display: "grid",
    gridTemplateColumns: "4.5rem minmax(0, 1fr)",
    rowGap: space.s2,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  row: { display: "contents" },
  kind: {
    color: color.mutedForeground,
    fontSize: text.xs,
    lineHeight: leading.sm,
  },
})

export const Route = createFileRoute("/_shell/changelog/feed")({ component: Feed })

function Feed() {
  const toc = releases.map((release) => ({
    title: release.title,
    url: `#${release.id}`,
    depth: 2,
  }))

  return (
    <ArticleLayout toc={toc}>
      <div {...stylex.props(styles.feed)}>
        {releases.map((release) => {
          const preview = previews[release.id]
          return (
            <VStack
              key={release.id}
              render={<section />}
              id={release.id}
              gap={5}
              xstyle={styles.release}
            >
              <VStack gap={2}>
                <time dateTime={release.date} {...stylex.props(styles.date)}>
                  {formatReleaseDate(release.date)}
                </time>
                <Heading level={2} size="xl2">
                  {release.title}
                </Heading>
                <p {...stylex.props(styles.summary)}>{release.summary}</p>
              </VStack>

              {preview && (
                <ComponentPreview
                  name={preview.name}
                  component={preview.component}
                  hideCode
                  style={styles.preview}
                />
              )}

              <ul {...stylex.props(styles.list)}>
                {release.changes.map((change) => (
                  <li key={change.text} {...stylex.props(styles.row)}>
                    <span {...stylex.props(styles.kind)}>{kindLabel[change.kind]}</span>
                    <span>
                      <ChangeText change={change} />
                    </span>
                  </li>
                ))}
              </ul>
            </VStack>
          )
        })}
      </div>
    </ArticleLayout>
  )
}
