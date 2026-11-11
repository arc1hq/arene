"use client"

import { useState, type FormEvent } from "react"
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
import { widths } from "@ui/theme/widths"

const items = [
  { name: "detail", required: true },
  { name: "audience", required: true },
]

type Errors = Partial<Record<"detail" | "audience", string>>

function validate(answers: FormData): Errors {
  if (answers.get("audience") === "public" && answers.get("detail") === "summary") {
    return { detail: "A public answer needs enough context. Choose a complete answer." }
  }
  return {}
}

export default function QuestionnaireValidation() {
  const [item, setItem] = useState("detail")
  const [errors, setErrors] = useState<Errors>({})

  function clearError(name: keyof Errors) {
    setErrors(({ [name]: _cleared, ...rest }) => rest)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    const nextErrors = validate(answers)
    setErrors(nextErrors)
    const firstInvalid = items.find(({ name }) => name in nextErrors)
    if (firstInvalid) {
      setItem(firstInvalid.name)
      return
    }
    toast.add({
      title: "Agent response configured",
      description: `Detail: ${answers.get("detail")} · Audience: ${answers.get("audience")}`,
    })
  }

  return (
    <Questionnaire
      item={item}
      items={items}
      onItemChange={setItem}
      onSubmit={handleSubmit}
      xstyle={widths.md}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="detail" required invalid={Boolean(errors.detail)}>
        <QuestionnaireTitle>How much detail should the answer include?</QuestionnaireTitle>
        <QuestionnaireDescription>Choose the response depth.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="summary" onChange={() => clearError("detail")}>
            Concise summary
          </QuestionnaireChoice>
          <QuestionnaireChoice value="complete" onChange={() => clearError("detail")}>
            Complete answer
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{errors.detail}</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="audience" required invalid={Boolean(errors.audience)}>
        <QuestionnaireTitle>Who will read the answer?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Public answers require complete context.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="team" onChange={() => clearError("audience")}>
            My team
          </QuestionnaireChoice>
          <QuestionnaireChoice value="public" onChange={() => clearError("audience")}>
            Public audience
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{errors.audience}</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Validate answers</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
