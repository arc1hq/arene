import * as stylex from "@stylexjs/stylex"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/base/tabs"
import { textStyles } from "@ui/base/text"

const styles = stylex.create({
  tabs: { width: "100%", maxWidth: "26rem" },
})

export default function TabsLine() {
  return (
    <Tabs defaultValue="overview" xstyle={styles.tabs}>
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" xstyle={textStyles.tones.muted}>
        12 builds today, and 2 waiting for review.
      </TabsContent>
      <TabsContent value="analytics" xstyle={textStyles.tones.muted}>
        The median build fell from 94 to 71 seconds.
      </TabsContent>
      <TabsContent value="reports" xstyle={textStyles.tones.muted}>
        5 reports ready to download.
      </TabsContent>
    </Tabs>
  )
}
