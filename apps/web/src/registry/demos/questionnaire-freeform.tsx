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
    name: "plan",
    required: true,
    choices: [{ value: "deprecate" }, { value: "codemod" }, { value: "remove" }],
  },
] as const

export default function QuestionnaireFreeform() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const plan = new FormData(event.currentTarget).get("plan")
    toast.add({ title: "Plan chosen", description: String(plan ?? "None") })
  }

  return (
    <Questionnaire items={items} shortcuts="letters" onSubmit={handleSubmit} xstyle={widths.md}>
      <QuestionnaireItem name="plan" required>
        <QuestionnaireTitle>How should the agent remove the old API?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Pick a plan, or write the steps you want.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="deprecate">
            Deprecate it now, remove it later
          </QuestionnaireChoice>
          <QuestionnaireChoice value="codemod">
            Move every caller with a codemod
          </QuestionnaireChoice>
          <QuestionnaireChoice value="remove">Remove it in one change</QuestionnaireChoice>
          <QuestionnaireInput aria-label="Another plan" placeholder="Describe a different plan…" />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit>Go with this plan</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
