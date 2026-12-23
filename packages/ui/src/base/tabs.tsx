"use client"

import { createContext, use } from "react"
import type { CSSProperties } from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import * as stylex from "@stylexjs/stylex"
import type { StyleXStyles } from "@stylexjs/stylex"
import { clsx } from "clsx"

import { stateStyles } from "@ui/lib/state-styles"
import { states } from "@ui/theme/states"
import { color, duration, ease, leading, radius, space, text } from "@ui/theme/tokens.stylex"

const tabsTriggerIdle = `light-dark(color-mix(in oklab, ${color.foreground} 60%, transparent), ${color.mutedForeground})`

const TabsIndicatorContext = createContext(false)

const TabsOrientationContext = createContext<"horizontal" | "vertical">("horizontal")
const TabsVariantContext = createContext<TabsVariant>("default")

type TabsVariant = keyof typeof listVariants

const pillRadius = `var(--tabs-indicator-radius, max(0px, calc(var(--arene-well-radius, ${radius.lg}) - var(--arene-well-inset, ${space.s0_5}))))`

const styles = stylex.create({
  root: { display: "flex", gap: space.s2 },
  rootHorizontal: { flexDirection: "column" },
  rootVertical: { flexDirection: "row", gap: space.s5 },

  list: {
    position: "relative",
    display: "inline-flex",
    height: space.s8,
    width: "fit-content",
    alignItems: "center",
    justifyContent: "center",
    color: color.mutedForeground,
  },
  listVertical: { height: "fit-content", flexDirection: "column" },

  trigger: {
    position: "relative",
    display: "inline-flex",
    height: "100%",
    flexGrow: 1,
    flexBasis: 0,
    alignItems: "center",
    justifyContent: "center",
    gap: space.s2,
    borderRadius: pillRadius,
    borderWidth: 1,
    borderStyle: "solid",
    "--arene-border-color": color.transparent,
    paddingInline: space.s3,
    paddingBlock: space.s1,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
    whiteSpace: "nowrap",
    color: { default: tabsTriggerIdle, ":hover": color.foreground },
    transitionProperty: "color, background-color, border-color, box-shadow",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
    "--arene-icon-size": space.s4,
  },
  triggerVertical: { width: "100%", justifyContent: "flex-start" },
  triggerActive: { color: color.foreground },
  triggerIconStart: { paddingInlineStart: space.s2 },
  triggerIconEnd: { paddingInlineEnd: space.s2 },

  pill: {
    pointerEvents: "none",
    position: "absolute",
    borderRadius: pillRadius,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--arene-border-color)",
    boxShadow: "var(--arene-key-surface)",
    top: "var(--active-tab-top)",
    left: "var(--active-tab-left)",
    height: "var(--active-tab-height)",
    width: "var(--active-tab-width)",
    transitionProperty: "left, top, width, height",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },

  clip: {
    pointerEvents: "none",
    position: "absolute",
    inset: 0,
    userSelect: "none",
    backgroundColor: color.transparent,
    boxShadow: "none",
    clipPath: `inset(var(--active-tab-top, 0px) calc(100% - var(--active-tab-left, 0px) - var(--active-tab-width, 0px)) calc(100% - var(--active-tab-top, 0px) - var(--active-tab-height, 0px)) var(--active-tab-left, 0px) round ${pillRadius})`,
    transitionProperty: "clip-path",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },

  line: {
    pointerEvents: "none",
    position: "absolute",
    backgroundColor: `var(--tabs-indicator-color, ${color.foreground})`,
    transitionProperty: "left, top, width, height",
    transitionDuration: {
      default: duration.slide,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.out,
  },
  lineHorizontal: {
    bottom: "-0.5px",
    left: "var(--active-tab-left)",
    height: "2px",
    width: "var(--active-tab-width)",
  },
  lineVertical: {
    top: "var(--active-tab-top)",
    right: "-0.5px",
    height: "var(--active-tab-height)",
    width: "2px",
  },

  content: { flexGrow: 1, fontSize: text.sm, lineHeight: leading.sm, outlineStyle: "none" },
  contentVertical: { paddingTop: `calc(${space.s0_5} + ${space.s1} + 1px)` },
})

const lineList = stylex.create({
  line: {
    gap: space.s1,
    paddingBlock: space.s0_5,
    "::before": {
      content: "''",
      position: "absolute",
      insetInline: 0,
      bottom: "-0.5px",
      height: 1,
      backgroundColor: color.border,
    },
  },
  lineVertical: {
    gap: space.s1,
    paddingBlock: space.s0_5,
    "::before": {
      content: "''",
      position: "absolute",
      insetBlock: space.s0_5,
      right: 0,
      width: 1,
      backgroundColor: color.border,
    },
  },
})

const listVariants = { default: [states.well, states.wellSm], line: lineList.line }

const tabsStyles = {
  list: styles.list,
  variants: listVariants,
  trigger: [states.focusRing, styles.trigger],
}

type TabsProps = Omit<TabsPrimitive.Root.Props, "className" | "style"> & {
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
}

function Tabs({ xstyle, className, style, orientation = "horizontal", ...props }: TabsProps) {
  const sx = stylex.props(
    styles.root,
    orientation === "vertical" ? styles.rootVertical : styles.rootHorizontal,
    xstyle,
  )

  return (
    <TabsOrientationContext value={orientation}>
      <TabsPrimitive.Root
        data-slot="tabs"
        data-orientation={orientation}
        orientation={orientation}
        {...sx}
        {...props}
        className={clsx(sx.className, className)}
        style={{ ...sx.style, ...style }}
      />
    </TabsOrientationContext>
  )
}

type TabsListProps = Omit<TabsPrimitive.List.Props, "className" | "style"> & {
  variant?: TabsVariant
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
}

function TabsList({
  xstyle,
  className,
  style,
  variant = "default",
  children,
  ...props
}: TabsListProps) {
  const orientation = use(TabsOrientationContext)
  const vertical = orientation === "vertical"

  const variantStyles =
    vertical && variant === "line" ? lineList.lineVertical : listVariants[variant]
  const rowStyles = [styles.list, vertical && styles.listVertical, variantStyles, xstyle]
  const sx = stylex.props(...rowStyles)

  return (
    <TabsVariantContext value={variant}>
      <TabsPrimitive.List
        data-slot="tabs-list"
        data-variant={variant}
        {...sx}
        {...props}
        className={clsx(sx.className, className)}
        style={{ ...sx.style, ...style }}
      >
        {children}
        {variant === "default" && (
          <>
            <TabsPrimitive.Indicator
              data-slot="tabs-indicator-pill"
              renderBeforeHydration
              {...stylex.props(states.wellKey, styles.pill)}
            />
            <TabsPrimitive.Indicator
              data-slot="tabs-indicator"
              aria-hidden
              renderBeforeHydration
              {...stylex.props(...rowStyles, styles.clip)}
            >
              <TabsIndicatorContext value={true}>{children}</TabsIndicatorContext>
            </TabsPrimitive.Indicator>
          </>
        )}
        {variant === "line" && (
          <TabsPrimitive.Indicator
            data-slot="tabs-indicator"
            renderBeforeHydration
            {...stylex.props(styles.line, vertical ? styles.lineVertical : styles.lineHorizontal)}
          />
        )}
      </TabsPrimitive.List>
    </TabsVariantContext>
  )
}

type TabsTriggerProps = Omit<TabsPrimitive.Tab.Props, "className" | "style"> & {
  iconPosition?: "start" | "end" | "both"
  xstyle?: StyleXStyles
  style?: CSSProperties
  className?: string
}

function TabsTrigger({
  xstyle,
  style,
  className,
  iconPosition,
  children,
  ...props
}: TabsTriggerProps) {
  const orientation = use(TabsOrientationContext)
  const variant = use(TabsVariantContext)
  const vertical = orientation === "vertical"

  const shared = [
    states.focusRing,
    styles.trigger,
    vertical && styles.triggerVertical,
    (iconPosition === "start" || iconPosition === "both") && styles.triggerIconStart,
    (iconPosition === "end" || iconPosition === "both") && styles.triggerIconEnd,
  ] as const

  if (use(TabsIndicatorContext)) {
    const sx = stylex.props(...shared, styles.triggerActive, xstyle)
    return (
      <span
        data-slot="tabs-indicator-tab"
        data-active=""
        {...sx}
        className={clsx("arene-icons", sx.className, className)}
        style={{ ...sx.style, ...style }}
      >
        {children}
      </span>
    )
  }

  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      {...props}
      {...stateStyles(
        (state) => [
          ...shared,
          variant !== "default" && state.active && styles.triggerActive,
          state.disabled && states.disabledFocusable,
          xstyle,
        ],
        { className, style, hook: "arene-icons" },
      )}
    >
      {children}
    </TabsPrimitive.Tab>
  )
}

type TabsContentProps = Omit<TabsPrimitive.Panel.Props, "className" | "style"> & {
  xstyle?: StyleXStyles
  className?: string
  style?: CSSProperties
}

function TabsContent({ xstyle, className, style, ...props }: TabsContentProps) {
  const vertical = use(TabsOrientationContext) === "vertical"
  const sx = stylex.props(styles.content, vertical && styles.contentVertical, xstyle)
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      {...sx}
      {...props}
      className={clsx(sx.className, className)}
      style={{ ...sx.style, ...style }}
    />
  )
}

export {
  Tabs,
  TabsContent,
  TabsList,
  tabsStyles,
  TabsTrigger,
  type TabsContentProps,
  type TabsListProps,
  type TabsProps,
  type TabsTriggerProps,
  type TabsVariant,
}
