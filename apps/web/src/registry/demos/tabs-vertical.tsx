import * as stylex from "@stylexjs/stylex"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/base/tabs"
import { color } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  list: { minWidth: "9rem" },
  body: { color: color.mutedForeground },
})

export default function TabsVertical() {
  return (
    <Tabs defaultValue="account" orientation="vertical">
      <TabsList xstyle={styles.list}>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="account" xstyle={styles.body}>
        Make changes to your account here.
      </TabsContent>
      <TabsContent value="password" xstyle={styles.body}>
        Change your password here.
      </TabsContent>
      <TabsContent value="notifications" xstyle={styles.body}>
        Choose what you get emailed about.
      </TabsContent>
    </Tabs>
  )
}
