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
    value: "exports",
    trigger: "Which formats can I export?",
    content:
      "Markdown, PDF and LaTeX. Exports keep equations, figures and citations, and a notebook with data can include its CSV files.",
  },
  {
    value: "versions",
    trigger: "Can I restore an earlier version?",
    content:
      "Yes. Every save is kept in the notebook's history. Open a version to compare it with the current one, then restore it.",
  },
  {
    value: "citations",
    trigger: "How do citations work?",
    content:
      "Paste a DOI or an arXiv ID and the reference fills itself in. The bibliography at the end of the notebook updates as you cite.",
  },
]

export default function AccordionBorders() {
  return (
    <Accordion defaultValue={["exports"]} xstyle={styles.accordion}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value} xstyle={styles.item}>
          <AccordionTrigger>{item.trigger}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
