import * as stylex from "@stylexjs/stylex"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@ui/base/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/base/tabs"
import { textStyles } from "@ui/base/text"

const styles = stylex.create({
  tabs: { width: "100%", maxWidth: "26rem" },
})

export default function TabsDemo() {
  return (
    <Tabs defaultValue="overview" xstyle={styles.tabs}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <Card>
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>
              Your key metrics and recent project activity, in one place.
            </CardDescription>
          </CardHeader>
          <CardContent xstyle={textStyles.tones.muted}>
            You have 12 active projects and 3 pending tasks.
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="analytics">
        <Card>
          <CardHeader>
            <CardTitle>Analytics</CardTitle>
            <CardDescription>Performance and engagement over the last 30 days.</CardDescription>
          </CardHeader>
          <CardContent xstyle={textStyles.tones.muted}>
            Page views are up 25% compared to last month.
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="reports">
        <Card>
          <CardHeader>
            <CardTitle>Reports</CardTitle>
            <CardDescription>Generate and download your detailed reports.</CardDescription>
          </CardHeader>
          <CardContent xstyle={textStyles.tones.muted}>
            You have 5 reports ready to export.
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="settings">
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
            <CardDescription>Account preferences for this workspace.</CardDescription>
          </CardHeader>
          <CardContent xstyle={textStyles.tones.muted}>
            Configure notifications, security, and themes.
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
