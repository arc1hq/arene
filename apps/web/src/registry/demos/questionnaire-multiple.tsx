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
    name: "reading",
    required: true,
    choices: [{ value: "issue" }, { value: "tests" }, { value: "decisions" }, { value: "blame" }],
  },
] as const

export default function QuestionnaireMultiple() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const reading = new FormData(event.currentTarget).getAll("reading")
    toast.add({ title: "Reading list set", description: reading.join(", ") || "None" })
  }

  return (
    <Questionnaire items={items} shortcuts="letters" onSubmit={handleSubmit} xstyle={widths.md}>
      <QuestionnaireItem name="reading" multiple required>
        <QuestionnaireTitle>What should the agent read before it starts?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Pick everything that bears on the change.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="issue">The original issue</QuestionnaireChoice>
          <QuestionnaireChoice value="tests">The failing tests</QuestionnaireChoice>
          <QuestionnaireChoice value="decisions">Past design decisions</QuestionnaireChoice>
          <QuestionnaireChoice value="blame">Git blame for the file</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit>Start reading</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
