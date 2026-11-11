"use client"

import type { FormEvent } from "react"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@ui/base/questionnaire"
import { toast } from "@ui/base/toast"
import { widths } from "@ui/theme/widths"

const items = [
  {
    name: "approach",
    required: true,
    choices: [{ value: "incremental" }, { value: "module" }, { value: "rewrite" }],
  },
] as const

export default function QuestionnaireFreeform() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const approach = new FormData(event.currentTarget).get("approach")
    toast.add({ title: "Approach selected", description: String(approach ?? "None") })
  }

  return (
    <Questionnaire items={items} shortcuts="letters" onSubmit={handleSubmit} xstyle={widths.md}>
      <QuestionnaireItem name="approach" required>
        <QuestionnaireTitle>How should the agent approach this refactor?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Choose a strategy or write a more specific instruction.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="incremental">
            Make the smallest safe change
          </QuestionnaireChoice>
          <QuestionnaireChoice value="module">Refactor one module at a time</QuestionnaireChoice>
          <QuestionnaireChoice value="rewrite">
            Replace the implementation completely
          </QuestionnaireChoice>
          <QuestionnaireInput
            aria-label="Another refactoring approach"
            placeholder="Describe another approach…"
          />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit>Use this approach</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
