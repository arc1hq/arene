import { Children, isValidElement, type ReactNode } from "react"
import * as stylex from "@stylexjs/stylex"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/base/tabs"
import { useTabGroup } from "@ui/lib/tab-group"
import { space } from "@ui/theme/tokens.stylex"
import { installMethods, type InstallMethod } from "@/config/site"

const styles = stylex.create({
  root: { gap: 0, marginBlock: space.s6 },
  header: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: space.s4,
    rowGap: space.s3,
  },
  list: { height: space.s8 },
  trigger: { paddingInline: space.s3 },
  panel: { fontSize: "inherit", lineHeight: "inherit" },
})

export function InstallHeading({ children }: { children?: ReactNode }) {
  return children
}

export function InstallTabs({ children }: { children?: ReactNode }) {
  const [stored, setValue] = useTabGroup(installMethods[0].value, "install-method", true)
  const value = installMethods.some((method) => method.value === stored)
    ? stored
    : installMethods[0].value

  const items = Children.toArray(children)
  const heading = items.find((child) => isValidElement(child) && child.type === InstallHeading)
  const panels = items.filter((child) => child !== heading)

  const list = (
    <TabsList xstyle={styles.list} className="not-typeset">
      {installMethods.map((method) => (
        <TabsTrigger key={method.value} value={method.value} xstyle={styles.trigger}>
          {method.label}
        </TabsTrigger>
      ))}
    </TabsList>
  )

  return (
    <Tabs
      value={value}
      onValueChange={(next) => setValue(String(next))}
      xstyle={styles.root}
      data-slot="install-tabs"
      data-heading={heading ? "" : undefined}
    >
      {heading ? (
        <div data-slot="install-tabs-header" {...stylex.props(styles.header)}>
          {heading}
          {list}
        </div>
      ) : (
        list
      )}
      {panels}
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
