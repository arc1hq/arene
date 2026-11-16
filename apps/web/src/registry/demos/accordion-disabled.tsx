import * as stylex from "@stylexjs/stylex"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ui/base/accordion"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  accordion: { maxWidth: width.lg },
})

export default function AccordionDisabled() {
  return (
    <Accordion xstyle={styles.accordion}>
      <AccordionItem value="members">
        <AccordionTrigger>How many people can join a workspace?</AccordionTrigger>
        <AccordionContent>
          Up to 50 on the standard plan. Owners add and remove members from the Members page in the
          workspace settings.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="archive" disabled>
        <AccordionTrigger>Archived notebooks</AccordionTrigger>
        <AccordionContent>
          Archived notebooks are read-only. Restore the workspace to open this section.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="email">
        <AccordionTrigger>How do I change my sign-in email?</AccordionTrigger>
        <AccordionContent>
          Change it under Account. We send a code to the new address, and the change applies once
          you enter it.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
