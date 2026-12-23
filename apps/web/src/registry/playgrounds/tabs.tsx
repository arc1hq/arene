import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/base/tabs"
import { textStyles } from "@ui/base/text"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./tabs.controls"

export default function TabsPlayground({
  orientation,
  variant,
  disabled,
}: PlaygroundValues<typeof controls>) {
  return (
    <Tabs defaultValue="overview" orientation={orientation} xstyle={widths.sm}>
      <TabsList variant={variant}>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports" disabled={disabled}>
          Reports
        </TabsTrigger>
      </TabsList>
      <TabsContent value="overview" xstyle={textStyles.tones.muted}>
        12 builds ran today, and 2 are waiting for review.
      </TabsContent>
      <TabsContent value="analytics" xstyle={textStyles.tones.muted}>
        The median build fell from 94 to 71 seconds.
      </TabsContent>
      <TabsContent value="reports" xstyle={textStyles.tones.muted}>
        5 reports are ready to download.
      </TabsContent>
    </Tabs>
  )
}
