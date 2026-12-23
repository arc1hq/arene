import { Button } from "@ui/base/button"
import { Heading } from "@ui/base/heading"
import { Stack, type SpacingStep } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./stack.controls"

export default function StackPlayground({ gap, ...props }: PlaygroundValues<typeof controls>) {
  return (
    <Stack {...props} gap={Number(gap) as SpacingStep} width="100%" minHeight="14rem">
      <Heading size="xl2">Deployments</Heading>
      <Text tone="muted">12 this week</Text>
      <Button variant="outline">View all</Button>
    </Stack>
  )
}
