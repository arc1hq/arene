import * as stylex from "@stylexjs/stylex"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ui/base/accordion"
import { radius, space, width } from "@ui/theme/tokens.stylex"

const styles = stylex.create({
  accordion: {
    maxWidth: width.lg,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radius.xl,
  },
  item: { paddingInline: space.s4 },
})

const items = [
  {
    value: "billing",
    trigger: "How does billing work?",
    content:
      "Monthly and annual plans are charged at the start of each cycle. Cancel any time. Every plan includes automatic backups and unlimited team members.",
  },
  {
    value: "security",
    trigger: "Is my data secure?",
    content:
      "We use end-to-end encryption, SOC 2 Type II compliance, and third-party security audits. Data is encrypted at rest and in transit.",
  },
  {
    value: "integration",
    trigger: "What integrations do you support?",
    content:
      "We integrate with 500+ tools including Slack, Zapier, Salesforce, and HubSpot. Build your own with the REST API and webhooks.",
  },
]

export default function AccordionBorders() {
  return (
    <Accordion defaultValue={["billing"]} xstyle={styles.accordion}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value} xstyle={styles.item}>
          <AccordionTrigger>{item.trigger}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
