import * as stylex from "@stylexjs/stylex"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ui/base/accordion"
import { width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  accordion: { maxWidth: width.lg },
})

const items = [
  {
    value: "reminders",
    trigger: "Reminders",
    content:
      "Choose when you hear about reviews that are due. Reminders arrive as a daily email digest or as a notification on your phone.",
  },
  {
    value: "access",
    trigger: "Sharing and access",
    content:
      "Decide who can open the workspace. Invite collaborators by email, require two-step sign-in and sign out devices you no longer use.",
  },
  {
    value: "plan",
    trigger: "Plan and invoices",
    content:
      "See which plan the workspace is on and download past invoices. Change the card on file or cancel the plan at any time.",
  },
]

export default function AccordionMultiple() {
  return (
    <Accordion multiple defaultValue={["reminders", "access"]} xstyle={styles.accordion}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.trigger}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
