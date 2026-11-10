import { useLayoutEffect, useRef } from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import * as stylex from "@stylexjs/stylex"
import { clsx } from "clsx"
import { ClipboardTextIcon } from "@phosphor-icons/react/dist/csr/ClipboardText"
import { TerminalWindowIcon } from "@phosphor-icons/react/dist/csr/TerminalWindow"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"
import { states } from "@ui/theme/states"
import { color, duration, ease, leading, radius, space, text } from "@ui/theme/tokens.stylex"
import { installMethods, type InstallMethod } from "@/config/site"

const inset = "3px"
const iconGap = space.s1_5
const iconShift = `calc((${space.s4} + ${iconGap}) / 2)`
const idle = `light-dark(color-mix(in oklab, ${color.foreground} 60%, transparent), ${color.mutedForeground})`

const icons: Record<InstallMethod, PhosphorIcon> = {
  command: TerminalWindowIcon,
  manual: ClipboardTextIcon,
}

const styles = stylex.create({
  list: {
    position: "relative",
    display: "inline-grid",
    gridAutoFlow: "column",
    height: space.s8,
    padding: inset,
    borderRadius: radius.lg,
  },
  pill: {
    position: "absolute",
    inset: 0,
    gridRowStart: "1",
    gridRowEnd: "span 1",
    borderRadius: `calc(${radius.lg} - ${inset})`,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--carbon-border-color)",
    boxShadow: "var(--carbon-key-surface)",
    pointerEvents: "none",
    transitionProperty: "transform, width",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },
  tab: {
    position: "relative",
    gridRowStart: "1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: iconGap,
    paddingInline: space.s2,
    borderRadius: `calc(${radius.lg} - ${inset})`,
    fontSize: text.sm,
    lineHeight: leading.sm,
    fontWeight: 500,
    whiteSpace: "nowrap",
    color: { default: idle, ":hover": color.foreground },
    transitionProperty: "color",
    transitionDuration: duration.color,
    outlineStyle: { default: "none", ":focus-visible": "solid" },
    outlineWidth: { default: null, ":focus-visible": "1px" },
    outlineColor: { default: null, ":focus-visible": color.ring },
  },
  tabActive: { color: color.foreground },
  icon: {
    display: "flex",
    flexShrink: 0,
    width: space.s4,
    height: space.s4,
    transitionProperty: "opacity, transform",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },
  iconWaitsEnd: { opacity: 0, transform: `translateX(${space.s2}) scale(0.6)` },
  iconWaitsStart: { opacity: 0, transform: `translateX(calc(-1 * ${space.s2})) scale(0.6)` },
  label: {
    transitionProperty: "transform",
    transitionDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    transitionTimingFunction: ease.spring,
  },
  labelCentered: { transform: `translateX(calc(-1 * ${iconShift}))` },
})

export function InstallMethodSwitch({ value }: { value: InstallMethod }) {
  const active = installMethods.findIndex((method) => method.value === value)
  const pill = useRef<HTMLSpanElement>(null)
  const tabs = useRef<(HTMLElement | null)[]>([])
  const previous = useRef(active)

  useLayoutEffect(() => {
    const from = tabs.current[previous.current]
    const to = tabs.current[active]
    previous.current = active
    const node = pill.current
    if (!node || !from || !to || from === to) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const start = from.getBoundingClientRect()
    const end = to.getBoundingClientRect()
    node.style.transition = "none"
    node.style.transform = `translateX(${start.left - end.left}px)`
    node.style.width = `${start.width}px`
    void node.offsetWidth
    node.style.transition = ""
    node.style.transform = ""
    node.style.width = `${end.width}px`

    const settle = (event: TransitionEvent) => {
      if (event.propertyName !== "width") return
      node.style.width = ""
      node.removeEventListener("transitionend", settle)
    }
    node.addEventListener("transitionend", settle)
    return () => node.removeEventListener("transitionend", settle)
  }, [active])

  const sx = stylex.props(states.well, styles.list)

  return (
    <TabsPrimitive.List
      data-slot="install-switch"
      {...sx}
      className={clsx(sx.className, "not-typeset")}
    >
      <span
        ref={pill}
        data-slot="install-switch-pill"
        aria-hidden
        {...stylex.props(states.wellKey, styles.pill)}
        style={{ gridColumnStart: active + 1, gridColumnEnd: "span 1" }}
      />
      {installMethods.map((method, index) => {
        const Icon = icons[method.value]
        const selected = index === active
        return (
          <TabsPrimitive.Tab
            key={method.value}
            ref={(node) => {
              tabs.current[index] = node
            }}
            value={method.value}
            data-slot="install-switch-tab"
            {...stylex.props(styles.tab, selected && styles.tabActive)}
            style={{ gridColumnStart: index + 1 }}
          >
            <span
              {...stylex.props(
                styles.icon,
                index < active && styles.iconWaitsEnd,
                index > active && styles.iconWaitsStart,
              )}
            >
              <Icon size="100%" aria-hidden="true" />
            </span>
            <span {...stylex.props(styles.label, !selected && styles.labelCentered)}>
              {method.label}
            </span>
          </TabsPrimitive.Tab>
        )
      })}
    </TabsPrimitive.List>
  )
}
