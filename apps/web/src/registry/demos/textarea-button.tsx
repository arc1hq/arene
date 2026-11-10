import { Button } from "@ui/base/button"
import { HStack, VStack } from "@ui/base/stack"
import { Textarea } from "@ui/base/textarea"
import { widths } from "@ui/theme/widths"

export default function TextareaButton() {
  return (
    <VStack gap={2} xstyle={widths.sm}>
      <Textarea placeholder="Type your message here." aria-label="Message" />
      <HStack justify="end">
        <Button>Send message</Button>
      </HStack>
    </VStack>
  )
}
