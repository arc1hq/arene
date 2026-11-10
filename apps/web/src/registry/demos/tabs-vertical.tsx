import * as stylex from "@stylexjs/stylex"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/base/tabs"
import { textStyles } from "@ui/base/text"

const styles = stylex.create({
  list: { minWidth: "9rem" },
})

export default function TabsVertical() {
  return (
    <Tabs defaultValue="account" orientation="vertical">
      <TabsList xstyle={styles.list}>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="account" xstyle={textStyles.tones.muted}>
        Make changes to your account here.
      </TabsContent>
      <TabsContent value="password" xstyle={textStyles.tones.muted}>
        Change your password here.
      </TabsContent>
      <TabsContent value="notifications" xstyle={textStyles.tones.muted}>
        Choose what you get emailed about.
      </TabsContent>
    </Tabs>
  )
}
