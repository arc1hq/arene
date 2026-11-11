import { createFileRoute, Link } from "@tanstack/react-router"
import * as stylex from "@stylexjs/stylex"
import { HStack, VStack } from "@ui/base/stack"
import { color, duration, ease, space, width } from "@ui/theme/tokens.stylex"
import { CarbonFace } from "@/components/carbon-face"
import { docsEntrySlug, siteConfig } from "@/config/site"
import { absoluteUrl, homeStructuredData } from "@/lib/page-head"
import { a11y } from "@/styles/a11y"

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteConfig.title },
      { property: "og:title", content: siteConfig.title },
      { name: "twitter:title", content: siteConfig.title },
      { "script:ld+json": homeStructuredData },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/") }],
  }),
  component: Home,
})

const styles = stylex.create({
  page: { minHeight: "100svh", paddingInline: space.s6 },
  above: { flexGrow: 2 },
  below: { flexGrow: 3 },
  block: { marginInline: "auto", width: "100%", maxWidth: width.md, paddingBlock: space.s12 },
  mark: { width: "10rem", height: "10rem" },
  lede: { color: color.mutedForeground, marginBlockStart: space.s8, textWrap: "pretty" },
  name: { color: color.foreground, fontWeight: 600 },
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
  nav: { marginBlockStart: space.s10 },
})

function Home() {
  return (
    <VStack render={<main />} xstyle={styles.page}>
      <div {...stylex.props(styles.above)} />
      <div {...stylex.props(styles.block)}>
        <h1 {...stylex.props(a11y.srOnly)}>carbon</h1>

        <CarbonFace xstyle={styles.mark} delay={1500} interactive />

        <p {...stylex.props(styles.lede)}>
          <strong {...stylex.props(styles.name)}>carbon</strong> is an opinionated design system
          built on top of{" "}
          <a
            href="https://base-ui.com/"
            target="_blank"
            rel="noopener noreferrer"
            {...stylex.props(styles.link)}
          >
            base-ui
          </a>{" "}
          and{" "}
          <a
            href="https://stylexjs.com/"
            target="_blank"
            rel="noopener noreferrer"
            {...stylex.props(styles.link)}
          >
            stylex
          </a>
        </p>

        <HStack render={<nav />} align="center" gap={5} xstyle={styles.nav}>
          <Link to="/docs/$" params={{ _splat: docsEntrySlug }} {...stylex.props(styles.link)}>
            docs
          </Link>
          <Link to="/changelog" {...stylex.props(styles.link)}>
            changelog
          </Link>
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            {...stylex.props(styles.link)}
          >
            github
          </a>
        </HStack>
      </div>
      <div {...stylex.props(styles.below)} />
    </VStack>
  )
}
