import { useEffect, useLayoutEffect, useState } from "react"
import NumberFlow from "@number-flow/react"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { StarIcon } from "@phosphor-icons/react/dist/csr/Star"
import { buttonStyles } from "@ui/base/button"
import { states } from "@ui/theme/states"
import { duration, ease, space } from "@ui/theme/tokens.stylex"
import GitHubIcon from "@icons/GitHubIcon"
import { siteConfig } from "@/config/site"
import { countFormat, fetchStars, isFresh, readStars, starsScript } from "@/lib/github-stars"

const formatCount = new Intl.NumberFormat("en-US", countFormat)

const starFill = "light-dark(oklch(0.83 0.17 84), oklch(0.72 0.17 65))"

const styles = stylex.create({
  link: {
    position: "relative",
    marginInlineStart: space.s1_5,
    paddingInlineStart: space.s2,
    paddingInlineEnd: space.s2_5,
    gap: space.s1_5,
    "--arene-icon-size": space.s4,
    "--star-shown": { default: 0, ":hover": 1, ":focus-visible": 1 },
  },
  glyph: { position: "relative", display: "flex" },
  mark: { opacity: "calc(1 - var(--star-shown))" },
  star: { position: "absolute", inset: 0, color: starFill, opacity: "var(--star-shown)" },
  fade: {
    transitionProperty: "opacity",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  label: {
    position: "relative",
    top: 1,
    display: "grid",
    alignItems: "center",
    fontVariantNumeric: "tabular-nums",
  },
  cell: { gridRow: "1", gridColumn: "1" },
  sizer: { visibility: "hidden" },
  count: { lineHeight: 1 },
})

type Stars = { count: number; from: number }

function StarCount({ count, from }: Stars) {
  const [shown, setShown] = useState(from)

  useEffect(() => setShown(count), [count])

  return (
    <NumberFlow
      value={shown}
      locales="en-US"
      format={countFormat}
      {...stylex.props(styles.cell, styles.count)}
    />
  )
}

export function GitHubStars() {
  const [stars, setStars] = useState<Stars | null>(null)

  useLayoutEffect(() => {
    const cached = readStars()
    if (cached) setStars({ count: cached.count, from: cached.count })
  }, [])

  useEffect(() => {
    const cached = readStars()
    if (cached && isFresh(cached)) return
    const controller = new AbortController()
    void fetchStars(controller.signal).then((count) => {
      if (count !== null && !controller.signal.aborted) {
        setStars({ count, from: cached?.count ?? 0 })
      }
    })
    return () => controller.abort()
  }, [])

  const label = `Star ${siteConfig.name} on GitHub`
  const sx = stylex.props(
    buttonStyles.base,
    buttonStyles.pressable,
    buttonStyles.gloss,
    buttonStyles.variants.default,
    buttonStyles.sizes.sm,
    styles.link,
  )

  return (
    <a
      href={siteConfig.socials.github}
      target="_blank"
      rel="noopener noreferrer"
      data-variant="default"
      {...sx}
      className={clsx("arene-icons", sx.className)}
    >
      <span aria-hidden="true" {...stylex.props(styles.glyph)}>
        <GitHubIcon {...stylex.props(styles.mark, styles.fade)} />
        <StarIcon weight="fill" {...stylex.props(styles.star, styles.fade)} />
      </span>
      <span aria-hidden="true" {...stylex.props(styles.label)}>
        <span
          suppressHydrationWarning
          {...stylex.props(styles.cell, styles.count, stars && styles.sizer)}
        >
          {stars ? formatCount.format(stars.count) : "Star"}
        </span>
        {stars && <StarCount {...stars} />}
      </span>
      <script dangerouslySetInnerHTML={{ __html: starsScript }} />
      <span {...stylex.props(states.srOnly)}>
        {stars ? `${label}, ${stars.count.toLocaleString("en-US")} stars` : label}
      </span>
    </a>
  )
}
