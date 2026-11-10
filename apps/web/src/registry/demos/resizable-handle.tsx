import * as stylex from "@stylexjs/stylex"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@ui/base/resizable"
import { VStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { radius, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  group: {
    maxWidth: width.sm,
    minHeight: "12.5rem",
    borderRadius: radius.lg,
    borderWidth: 1,
    borderStyle: "solid",
  },
})

export default function ResizableHandleDemo() {
  return (
    <ResizablePanelGroup orientation="horizontal" xstyle={styles.group}>
      <ResizablePanel defaultSize="25%">
        <VStack align="center" justify="center" padding={6} height="100%">
          <Text size="sm" weight="semibold">
            Sidebar
          </Text>
        </VStack>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="75%">
        <VStack align="center" justify="center" padding={6} height="100%">
          <Text size="sm" weight="semibold">
            Content
          </Text>
        </VStack>
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}
