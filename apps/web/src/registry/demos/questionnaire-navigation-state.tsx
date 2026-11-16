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
  type QuestionnaireItemStatus,
} from "@ui/base/questionnaire"
import { toast } from "@ui/base/toast"
import { widths } from "@ui/theme/widths"

const items = [
  { name: "permission", required: true },
  { name: "verification", required: true },
]

export default function QuestionnaireNavigationState() {
  const [item, setItem] = useState("permission")
  const [statuses, setStatuses] = useState<Record<string, QuestionnaireItemStatus>>({})
  const unanswered = (statuses[item] ?? "unanswered") === "unanswered"

  function track(name: string) {
    return (status: QuestionnaireItemStatus) =>
      setStatuses((current) => ({ ...current, [name]: status }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Limits saved",
      description: `May change: ${answers.get("permission")} · Must pass: ${answers.get("verification")}`,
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
      <QuestionnaireItem name="permission" required onStatusChange={track("permission")}>
        <QuestionnaireTitle>How much may the agent change?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Next is disabled until you pick an answer.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="source">Source files</QuestionnaireChoice>
          <QuestionnaireChoice value="tests">Source and test files</QuestionnaireChoice>
          <QuestionnaireChoice value="config">Source, tests and config</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="verification" required onStatusChange={track("verification")}>
        <QuestionnaireTitle>What has to pass before the agent stops?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="tests">Unit tests</QuestionnaireChoice>
          <QuestionnaireChoice value="types">Unit tests and types</QuestionnaireChoice>
          <QuestionnaireChoice value="visual">
            Unit tests, types and a visual check
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext disabled={unanswered} />
        <QuestionnaireSubmit disabled={unanswered}>Save limits</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
