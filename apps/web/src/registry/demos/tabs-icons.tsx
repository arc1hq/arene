import { Tabs, TabsList, TabsTrigger } from "@ui/base/tabs"
import { AppWindow, Code } from "lucide-react"

export default function TabsIcons() {
  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview" iconPosition="start">
          <AppWindow />
          Preview
        </TabsTrigger>
        <TabsTrigger value="code" iconPosition="start">
          <Code />
          Code
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
