import type { ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/base/tabs"
import { useTabGroup } from "@ui/lib/tab-group"
import { space } from "@ui/theme/tokens.stylex"
import { installMethods, type InstallMethod } from "@/config/site"

const styles = stylex.create({
  root: { marginBlock: space.s6 },
  panel: { fontSize: "inherit", lineHeight: "inherit" },
})

export function InstallTabs({ children }: { children?: ReactNode }) {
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
      <TabsList variant="line" className="not-typeset">
        {installMethods.map((method) => (
          <TabsTrigger key={method.value} value={method.value}>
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
