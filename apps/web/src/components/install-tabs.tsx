import type { ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/base/tabs"
import { useTabGroup } from "@ui/lib/tab-group"
import { breakpoints } from "@ui/theme/breakpoints.stylex"
import { space } from "@ui/theme/tokens.stylex"
import { installMethods, type InstallMethod } from "@/config/site"

const styles = stylex.create({
  root: { position: "relative", gap: 0, marginBlockStart: "1em", marginBlockEnd: space.s6 },
  list: { height: space.s8 },
  inline: {
    position: { default: null, [breakpoints.sm]: "absolute" },
    insetInlineEnd: { default: null, [breakpoints.sm]: 0 },
    insetBlockEnd: {
      default: null,
      [breakpoints.sm]: `calc(100% + 1em + (1.75em - ${space.s8}) / 2)`,
    },
  },
  trigger: { paddingInline: space.s3 },
  panel: { fontSize: "inherit", lineHeight: "inherit" },
})

export function InstallTabs({
  inline = false,
  children,
}: {
  inline?: boolean
  children?: ReactNode
}) {
  const [stored, setValue] = useTabGroup(installMethods[0].value, "install-method", true)
  const value = installMethods.some((method) => method.value === stored)
    ? stored
    : installMethods[0].value

  return (
    <Tabs
      value={value}
      onValueChange={(next) => setValue(String(next))}
      xstyle={styles.root}
      data-slot="install-tabs"
    >
      <TabsList xstyle={[styles.list, inline && styles.inline]} className="not-typeset">
        {installMethods.map((method) => (
          <TabsTrigger key={method.value} value={method.value} xstyle={styles.trigger}>
            {method.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </Tabs>
  )
}

export function InstallTab({ value, children }: { value: InstallMethod; children?: ReactNode }) {
  return (
    <TabsContent value={value} keepMounted xstyle={styles.panel} data-slot="install-tab">
      {children}
    </TabsContent>
  )
}
