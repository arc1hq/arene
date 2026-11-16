import { Fragment, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { Link } from "@tanstack/react-router"
import { HStack, VStack } from "@ui/base/stack"
import { color, duration, ease, leading, space, text, width } from "@ui/theme/tokens.stylex"
import { CarbonFace } from "@/components/carbon-face"
import { SearchShortcut } from "@/components/search-shortcut"
import { docsEntrySlug, siteConfig } from "@/config/site"
import { a11y } from "@/styles/a11y"
import { attr, type SectionId, type StepId } from "./contract"
import { Specimen } from "./specimen"

const MARK_SIZE = "10rem"
const LANDED_DELAY = 90

export type Face = "pending" | "still" | "landed" | null

const styles = stylex.create({
  page: {
    position: "relative",
    width: "100%",
    height: "100%",
    paddingInline: space.s6,
    overflow: "hidden",
    backgroundColor: color.background,
    color: color.foreground,
    fontSize: text.sm,
    lineHeight: leading.sm,
  },
  above: { flexGrow: 2 },
  below: { flexGrow: 3 },
  column: { marginInline: "auto", width: "100%", maxWidth: width.md },
  hidden: { opacity: 0 },
  mark: { width: MARK_SIZE, height: MARK_SIZE, color: color.foreground },
  intro: {
    display: "flex",
    flexDirection: "column",
    rowGap: space.s6,
    marginBlockStart: space.s8,
  },
  lede: { color: color.mutedForeground, textWrap: "pretty" },
  name: { color: color.foreground, fontWeight: 600 },
  grid: {
    display: "grid",
    gridTemplateColumns: "6rem 1fr",
    columnGap: space.s4,
    rowGap: space.s2,
  },
  term: { color: color.mutedForeground },
  value: { color: color.foreground, textWrap: "pretty" },
  links: { marginBlockStart: space.s8 },
  link: {
    color: color.foreground,
    textDecorationLine: "underline",
    textDecorationColor: {
      default: `color-mix(in oklab, ${color.mutedForeground} 50%, transparent)`,
      ":hover": color.foreground,
    },
    textUnderlineOffset: "4px",
    transitionProperty: "color, text-decoration-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
})

const facts: { term: string; value: ReactNode }[] = [
  { term: "primitives", value: <External href="https://base-ui.com/">base-ui</External> },
  {
    term: "styling",
    value: (
      <>
        <External href="https://stylexjs.com/">stylex</External>, compiled to atomic css
      </>
    ),
  },
  { term: "tokens", value: "oklch, as light-dark() pairs" },
]

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...stylex.props(styles.link)}>
      {children}
    </a>
  )
}

export function AssemblyPage({
  still,
  applied,
  face,
}: {
  still: boolean
  applied: ReadonlySet<StepId>
  face: Face
}) {
  const section = (id: SectionId, xstyle: stylex.StyleXStyles) => ({
    ...attr("section", id),
    ...stylex.props(xstyle, !still && styles.hidden),
  })

  return (
    <VStack data-slot="assembly-page" xstyle={styles.page}>
      <div {...stylex.props(styles.above)} />
      <div {...stylex.props(styles.column)}>
        <h1 {...stylex.props(a11y.srOnly)}>carbon</h1>
        <div {...attr("mark")} {...stylex.props(styles.mark)}>
          {face && (
            <CarbonFace
              delay={face === "landed" ? LANDED_DELAY : undefined}
              interactive
              xstyle={face === "pending" && styles.hidden}
            />
          )}
        </div>

        <div {...section("intro", styles.intro)}>
          <p {...stylex.props(styles.lede)}>
            <strong {...stylex.props(styles.name)}>carbon</strong> is an opinionated design system
            for react
          </p>
          <dl {...stylex.props(styles.grid)}>
            {facts.map(({ term, value }) => (
              <Fragment key={term}>
                <dt {...stylex.props(styles.term)}>{term}</dt>
                <dd {...stylex.props(styles.value)}>{value}</dd>
              </Fragment>
            ))}
            <dt {...stylex.props(styles.term)}>search</dt>
            <dd {...stylex.props(styles.value)}>
              <SearchShortcut />
            </dd>
          </dl>
        </div>

        <Specimen applied={applied} still={still} />

        <div {...section("links", styles.links)}>
          <HStack render={<nav />} align="center" gap={5} wrap="wrap">
            <Link to="/docs/$" params={{ _splat: docsEntrySlug }} {...stylex.props(styles.link)}>
              docs
            </Link>
            <Link to="/changelog" {...stylex.props(styles.link)}>
              changelog
            </Link>
            <External href={siteConfig.socials.github}>github</External>
            <External href={siteConfig.socials.x}>x</External>
          </HStack>
        </div>
      </div>
      <div {...stylex.props(styles.below)} />
    </VStack>
  )
}
