"use client"

import type { FormEvent } from "react"
import * as stylex from "@stylexjs/stylex"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@ui/base/questionnaire"
import { toast } from "@ui/base/toast"
import { duration, ease, space } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const enter = stylex.keyframes({
  from: { opacity: 0, transform: `translateY(${space.s2})` },
  to: { opacity: 1, transform: "none" },
})

const styles = stylex.create({
  item: {
    animationName: enter,
    animationDuration: {
      default: duration.panel,
      "@media (prefers-reduced-motion: reduce)": "0s",
    },
    animationTimingFunction: ease.out,
  },
})

const items = [
  { name: "task", required: true },
  { name: "review", required: true },
  { name: "delivery", required: true },
]

export default function QuestionnaireAnimated() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Agent workflow saved",
      description: items.map(({ name }) => answers.get(name)).join(" · "),
    })
  }

  return (
    <Questionnaire items={items} onSubmit={handleSubmit} xstyle={widths.md}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="task" required xstyle={styles.item}>
        <QuestionnaireTitle>What should the agent do?</QuestionnaireTitle>
        <QuestionnaireDescription>Choose the task for this run.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="implement">
            Implement the requested change
          </QuestionnaireChoice>
          <QuestionnaireChoice value="debug">Debug the current behavior</QuestionnaireChoice>
          <QuestionnaireChoice value="review">Review the implementation</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="review" required xstyle={styles.item}>
        <QuestionnaireTitle>How should the work be reviewed?</QuestionnaireTitle>
        <QuestionnaireDescription>Select the verification depth.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="targeted">Targeted checks</QuestionnaireChoice>
          <QuestionnaireChoice value="complete">Complete test suite</QuestionnaireChoice>
          <QuestionnaireChoice value="manual">Tests and manual QA</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="delivery" required xstyle={styles.item}>
        <QuestionnaireTitle>How should the result be delivered?</QuestionnaireTitle>
        <QuestionnaireDescription>Choose the final handoff format.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="summary">Concise summary</QuestionnaireChoice>
          <QuestionnaireChoice value="diff">Summary and changed files</QuestionnaireChoice>
          <QuestionnaireChoice value="handoff">Detailed review handoff</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Save workflow</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
