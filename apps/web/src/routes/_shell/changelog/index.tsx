import { createFileRoute } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { Heading } from "@ui/base/heading"
import { VStack } from "@ui/base/stack"
import { color, leading, radius, shadow, space, text } from "@ui/theme/tokens.stylex"
import { ChangeText } from "@/components/changelog-change"
import {
  changeKinds,
  formatReleaseDate,
  releaseShotPath,
  releases,
  type Release,
} from "@/lib/changelog"
import { shell } from "@/styles/tokens.stylex"

const wide = "@container (min-width: 48rem)"

const styles = stylex.create({
  timeline: {
    display: "flex",
    flexDirection: "column",
    rowGap: { default: space.s16, [wide]: space.s24 },
  },
  release: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "10rem minmax(0, 1fr)" },
    columnGap: space.s10,
    rowGap: space.s4,
    scrollMarginTop: `calc(${shell.headerHeight} + ${space.s6})`,
  },
  gutter: { minWidth: 0 },
  stamp: {
    position: { default: "static", [wide]: "sticky" },
    top: `calc(${shell.headerHeight} + ${space.s8})`,
    display: "flex",
    flexDirection: { default: "row", [wide]: "column" },
    alignItems: { default: "baseline", [wide]: "flex-start" },
    columnGap: space.s3,
    rowGap: space.s1,
    paddingBlockStart: { default: 0, [wide]: space.s1_5 },
  },
  date: {
    color: color.foreground,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
    fontVariantNumeric: "tabular-nums",
  },
  count: {
    color: color.mutedForeground,
    fontSize: text.xs,
    lineHeight: leading.xs,
    fontVariantNumeric: "tabular-nums",
  },
  body: { minWidth: 0 },
  summary: {
    maxInlineSize: "36em",
    color: color.mutedForeground,
    fontSize: text.base,
    lineHeight: leading.base,
    textWrap: "pretty",
  },
  frame: {
    "--changelog-frame-radius": radius.xl2,
    "--changelog-frame-inset": space.s1_5,
    padding: "var(--changelog-frame-inset)",
    borderRadius: "var(--changelog-frame-radius)",
    backgroundColor: color.tray,
  },
  panel: {
    overflow: "hidden",
    borderRadius: "calc(var(--changelog-frame-radius) - var(--changelog-frame-inset))",
    backgroundColor: color.card,
    boxShadow: shadow.raised,
  },
  shot: { width: "100%", height: "auto" },
  changes: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "5rem minmax(0, 1fr)" },
    columnGap: space.s6,
    rowGap: { default: space.s2, [wide]: space.s6 },
  },
  group: { display: "contents" },
  kind: {
    color: color.mutedForeground,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    rowGap: space.s2,
    marginBlockEnd: { default: space.s4, [wide]: 0 },
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
})

export const Route = createFileRoute("/_shell/changelog/")({ component: Timeline })

function Timeline() {
  return (
    <div {...stylex.props(styles.timeline)}>
      {releases.map((release, index) => (
        <ReleaseEntry key={release.id} release={release} eager={index === 0} />
      ))}
    </div>
  )
}

function ReleaseEntry({ release, eager }: { release: Release; eager: boolean }) {
  const count = release.changes.length

  return (
    <section id={release.id} {...stylex.props(styles.release)}>
      <div {...stylex.props(styles.gutter)}>
        <div {...stylex.props(styles.stamp)}>
          <time dateTime={release.date} {...stylex.props(styles.date)}>
            {formatReleaseDate(release.date)}
          </time>
          <span {...stylex.props(styles.count)}>
            {count} {count === 1 ? "change" : "changes"}
          </span>
        </div>
      </div>

      <VStack gap={8} xstyle={styles.body}>
        <VStack gap={3}>
          <Heading level={2} size="xl2">
            {release.title}
          </Heading>
          <p {...stylex.props(styles.summary)}>{release.summary}</p>
        </VStack>

        {release.shot && (
          <figure {...stylex.props(styles.frame)}>
            <div {...stylex.props(styles.panel)}>
              {(["light", "dark"] as const).map((scheme) => (
                <img
                  key={scheme}
                  src={releaseShotPath(release.id, scheme)}
                  alt={release.shot?.alt}
                  width={release.shot?.width}
                  height={release.shot?.height}
                  loading={eager ? "eager" : "lazy"}
                  decoding="async"
                  data-scheme-image={scheme}
                  {...stylex.props(styles.shot)}
                />
              ))}
            </div>
          </figure>
        )}

        <dl {...stylex.props(styles.changes)}>
          {changeKinds.map(({ value, label }) => {
            const changes = release.changes.filter((change) => change.kind === value)
            if (changes.length === 0) return null
            return (
              <div key={value} {...stylex.props(styles.group)}>
                <dt {...stylex.props(styles.kind)}>{label}</dt>
                <dd>
                  <ul {...stylex.props(styles.list)}>
                    {changes.map((change) => (
                      <li key={change.text}>
                        <ChangeText change={change} />
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )
          })}
        </dl>
      </VStack>
    </section>
  )
}
