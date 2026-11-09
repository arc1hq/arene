import * as stylex from "@stylexjs/stylex"

export const shell = stylex.defineConsts({
  headerHeight: "var(--header-height)",
  sidebarWidth: "var(--carbon-sidebar-width)",
})

export const shellLayer = stylex.defineConsts({
  header: 40,
})

export const shellQuery = stylex.defineConsts({
  gutters: "@container (min-width: 78rem)",
})

export const themeIcon = stylex.defineConsts({
  sun: "var(--theme-icon-sun)",
  moon: "var(--theme-icon-moon)",
  system: "var(--theme-icon-system)",
})
