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
  if (answers.get("audience") === "customers" && answers.get("detail") === "short") {
    return { detail: "Notes for customers need more than a few lines. Pick the full write-up." }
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
      title: "Release notes set up",
      description: `Length: ${answers.get("detail")} · Readers: ${answers.get("audience")}`,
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
        <QuestionnaireTitle>How long should the release notes be?</QuestionnaireTitle>
        <QuestionnaireDescription>Pick a length.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="short" onChange={() => clearError("detail")}>
            A few lines
          </QuestionnaireChoice>
          <QuestionnaireChoice value="full" onChange={() => clearError("detail")}>
            A full write-up
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{errors.detail}</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireItem name="audience" required invalid={Boolean(errors.audience)}>
        <QuestionnaireTitle>Who are the notes for?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Notes for customers need the full write-up.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="engineers" onChange={() => clearError("audience")}>
            Our engineers
          </QuestionnaireChoice>
          <QuestionnaireChoice value="customers" onChange={() => clearError("audience")}>
            Customers
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError>{errors.audience}</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Check answers</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
