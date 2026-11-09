import * as stylex from "@stylexjs/stylex"
import { Button } from "@ui/base/button"
import { HStack, VStack } from "@ui/base/stack"
import { Textarea } from "@ui/base/textarea"

const styles = stylex.create({
  form: { width: "100%", maxWidth: "24rem" },
  actions: { justifyContent: "flex-end" },
})

export default function TextareaButton() {
  return (
    <VStack gap={2} xstyle={styles.form}>
      <Textarea placeholder="Type your message here." aria-label="Message" />
      <HStack xstyle={styles.actions}>
        <Button>Send message</Button>
      </HStack>
    </VStack>
  )
}
