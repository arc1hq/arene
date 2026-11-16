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
      title: "Run settings saved",
      description: items.map(({ name }) => answers.get(name)).join(" · "),
    })
  }

  return (
    <Questionnaire items={items} onSubmit={handleSubmit} xstyle={widths.md}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="task" required xstyle={styles.item}>
        <QuestionnaireTitle>Which job is this run for?</QuestionnaireTitle>
        <QuestionnaireDescription>Pick one job per run.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="investigate">Investigate a bug report</QuestionnaireChoice>
          <QuestionnaireChoice value="upgrade">Upgrade a dependency</QuestionnaireChoice>
          <QuestionnaireChoice value="document">Write the missing docs</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="review" required xstyle={styles.item}>
        <QuestionnaireTitle>How should the agent check its work?</QuestionnaireTitle>
        <QuestionnaireDescription>Pick how far the checks go.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="types">Type check only</QuestionnaireChoice>
          <QuestionnaireChoice value="unit">Type check and unit tests</QuestionnaireChoice>
          <QuestionnaireChoice value="e2e">Every test, end to end</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="delivery" required xstyle={styles.item}>
        <QuestionnaireTitle>Where should the result go?</QuestionnaireTitle>
        <QuestionnaireDescription>Pick where the agent hands off.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="comment">A comment on the issue</QuestionnaireChoice>
          <QuestionnaireChoice value="branch">A pushed branch</QuestionnaireChoice>
          <QuestionnaireChoice value="draft">A draft pull request</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Save settings</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
