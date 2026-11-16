"use client"

import { useState, type FormEvent } from "react"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
  type QuestionnaireItemStatus,
} from "@ui/base/questionnaire"
import { toast } from "@ui/base/toast"
import { widths } from "@ui/theme/widths"

const items = [
  { name: "task", required: true },
  { name: "constraints" },
  { name: "review", required: true },
]

export default function QuestionnaireSkipDemo() {
  const [constraintStatus, setConstraintStatus] = useState<QuestionnaireItemStatus>("unanswered")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    const constraints =
      constraintStatus === "skipped" ? "Skipped" : (answers.get("constraints") ?? "None")
    toast.add({
      title: "Brief sent",
      description: `Purpose: ${answers.get("task") ?? "None"} · Limits: ${constraints} · Before handoff: ${
        answers.get("review") ?? "None"
      }`,
    })
  }

  return (
    <Questionnaire items={items} onSubmit={handleSubmit} xstyle={widths.md}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="task" required>
        <QuestionnaireTitle>What is this change for?</QuestionnaireTitle>
        <QuestionnaireDescription>Pick the closest match.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="add">Adding something new</QuestionnaireChoice>
          <QuestionnaireChoice value="fix">Fixing something broken</QuestionnaireChoice>
          <QuestionnaireChoice value="cleanup">Cleaning up old code</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="constraints" onStatusChange={setConstraintStatus}>
        <QuestionnaireTitle>Is anything off limits?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Answer if it matters, or press Skip to leave it out on purpose.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="no-packages">No new packages</QuestionnaireChoice>
          <QuestionnaireChoice value="no-schema">No schema changes</QuestionnaireChoice>
          <QuestionnaireChoice value="no-breaking">No breaking API changes</QuestionnaireChoice>
          <QuestionnaireInput aria-label="Another limit" placeholder="Describe another limit…" />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="review" required>
        <QuestionnaireTitle>What should the agent do before handing off?</QuestionnaireTitle>
        <QuestionnaireDescription>Pick the check it finishes with.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="tests">Run every test</QuestionnaireChoice>
          <QuestionnaireChoice value="diff">Reread its own diff</QuestionnaireChoice>
          <QuestionnaireChoice value="both">Both of those</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Send brief</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
