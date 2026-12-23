import * as stylex from "@stylexjs/stylex"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@ui/base/resizable"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { radius, width } from "@ui/theme/tokens.stylex"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./resizable.controls"

const styles = stylex.create({
  group: {
    maxWidth: width.sm,
    minHeight: "14rem",
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
  },
})

function Label({ children }: { children: string }) {
  return (
    <VStack align="center" justify="center" height="100%">
      <Text size="sm" weight="semibold">
        {children}
      </Text>
    </VStack>
  )
}

export default function ResizablePlayground({
  orientation,
  withHandle,
}: PlaygroundValues<typeof controls>) {
  return (
    <ResizablePanelGroup key={orientation} orientation={orientation} xstyle={styles.group}>
      <ResizablePanel defaultSize="50%">
        <Label>One</Label>
      </ResizablePanel>
      <ResizableHandle withHandle={withHandle} />
      <ResizablePanel defaultSize="50%">
        <ResizablePanelGroup orientation={orientation === "vertical" ? "horizontal" : "vertical"}>
          <ResizablePanel defaultSize="40%">
            <Label>Two</Label>
          </ResizablePanel>
          <ResizableHandle withHandle={withHandle} />
          <ResizablePanel defaultSize="60%">
            <Label>Three</Label>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
