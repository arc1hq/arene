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
      title: "Permissions saved",
      description: `Permission: ${answers.get("permission")} · Verification: ${answers.get("verification")}`,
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
        <QuestionnaireTitle>What may the agent modify?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Next stays disabled until an answer is selected.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="files">Project files</QuestionnaireChoice>
          <QuestionnaireChoice value="tests">Project files and tests</QuestionnaireChoice>
          <QuestionnaireChoice value="config">Files, tests, and configuration</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="verification" required onStatusChange={track("verification")}>
        <QuestionnaireTitle>What must pass before completion?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="tests">Tests</QuestionnaireChoice>
          <QuestionnaireChoice value="types">Tests and types</QuestionnaireChoice>
          <QuestionnaireChoice value="all">Tests, types, and visual QA</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext disabled={unanswered} />
        <QuestionnaireSubmit disabled={unanswered}>Save permissions</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
