import { Tabs, TabsList, TabsTrigger } from "@ui/base/tabs"
import { AppWindowIcon } from "@phosphor-icons/react/dist/csr/AppWindow"
import { CodeIcon } from "@phosphor-icons/react/dist/csr/Code"

export default function TabsIcons() {
  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview" iconPosition="start">
          <AppWindowIcon aria-hidden="true" />
          Preview
        </TabsTrigger>
        <TabsTrigger value="code" iconPosition="start">
          <CodeIcon aria-hidden="true" />
          Code
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
