import * as stylex from "@stylexjs/stylex"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ui/base/accordion"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  accordion: { maxWidth: width.lg },
})

export default function AccordionDemo() {
  return (
    <Accordion defaultValue={["drafts"]} xstyle={styles.accordion}>
      <AccordionItem value="drafts">
        <AccordionTrigger>Where are my drafts saved?</AccordionTrigger>
        <AccordionContent>
          Drafts save to your workspace every few seconds. A deleted draft stays in the trash for 30
          days before it is removed.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="sharing">
        <AccordionTrigger>Who can see a shared notebook?</AccordionTrigger>
        <AccordionContent>
          Only the people you invite. A link can be view-only or editable, and you can turn it off
          in the notebook&apos;s settings.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="offline">
        <AccordionTrigger>Can I work without a connection?</AccordionTrigger>
        <AccordionContent>
          Yes. Edits you make offline stay on the device and sync the next time you connect.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
