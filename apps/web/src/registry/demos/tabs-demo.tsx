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
            <CardDescription>Builds and reviews across the workspace today.</CardDescription>
          </CardHeader>
          <CardContent xstyle={textStyles.tones.muted}>
            12 builds ran today, and 2 are waiting for review.
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="analytics">
        <Card>
          <CardHeader>
            <CardTitle>Analytics</CardTitle>
            <CardDescription>Build times on the main branch over 30 days.</CardDescription>
          </CardHeader>
          <CardContent xstyle={textStyles.tones.muted}>
            The median build fell from 94 to 71 seconds.
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="reports">
        <Card>
          <CardHeader>
            <CardTitle>Reports</CardTitle>
            <CardDescription>Weekly summaries, ready as CSV or PDF.</CardDescription>
          </CardHeader>
          <CardContent xstyle={textStyles.tones.muted}>
            5 reports are ready to download.
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="settings">
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
            <CardDescription>Preferences for this workspace.</CardDescription>
          </CardHeader>
          <CardContent xstyle={textStyles.tones.muted}>
            Change notifications, sign-in and the color theme.
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
