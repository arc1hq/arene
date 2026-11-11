"use client"

import type { FormEvent } from "react"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@ui/base/questionnaire"
import { toast } from "@ui/base/toast"
import { widths } from "@ui/theme/widths"

const items = [
  {
    name: "context",
    required: true,
    choices: [{ value: "source" }, { value: "tests" }, { value: "docs" }, { value: "history" }],
  },
] as const

export default function QuestionnaireMultiple() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const context = new FormData(event.currentTarget).getAll("context")
    toast.add({ title: "Context selected", description: context.join(", ") || "None" })
  }

  return (
    <Questionnaire items={items} shortcuts="letters" onSubmit={handleSubmit} xstyle={widths.md}>
      <QuestionnaireItem name="context" multiple required>
        <QuestionnaireTitle>What context should the agent inspect?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Select every source that may affect the implementation.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="source">Relevant source files</QuestionnaireChoice>
          <QuestionnaireChoice value="tests">Existing tests</QuestionnaireChoice>
          <QuestionnaireChoice value="docs">Architecture documentation</QuestionnaireChoice>
          <QuestionnaireChoice value="history">Recent commit history</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit>Share context</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
