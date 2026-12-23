import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ui/base/accordion"
import { widths } from "@ui/theme/widths"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./accordion.controls"

export default function AccordionPlayground({
  multiple,
  disabled,
}: PlaygroundValues<typeof controls>) {
  return (
    <Accordion
      key={String(multiple)}
      multiple={multiple}
      disabled={disabled}
      defaultValue={multiple ? ["drafts", "sharing"] : ["drafts"]}
      xstyle={widths.lg}
    >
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
          Only the people you invite. A link can be view-only or editable.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="offline">
        <AccordionTrigger>Can I work without a connection?</AccordionTrigger>
        <AccordionContent>
          Yes. Edits you make offline sync the next time you connect.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
