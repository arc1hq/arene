"use client"

import type { FormEvent } from "react"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@ui/base/card"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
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
  {
    name: "task",
    required: true,
    choices: [{ value: "fix" }, { value: "refactor" }, { value: "docs" }],
  },
  {
    name: "output",
    required: true,
    choices: [{ value: "summary" }, { value: "files" }, { value: "review" }],
  },
] as const

export default function QuestionnaireCard() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Agent task created",
      description: `Task: ${answers.get("task")} · Handoff: ${answers.get("output")}`,
    })
  }

  return (
    <Questionnaire items={items} shortcuts="numbers" onSubmit={handleSubmit} xstyle={widths.md}>
      <Card>
        <CardHeader>
          <CardTitle>New agent task</CardTitle>
          <CardDescription>Two answers before the agent starts.</CardDescription>
          <CardAction>
            <QuestionnaireProgress />
          </CardAction>
        </CardHeader>
        <CardContent>
          <QuestionnaireItem name="task" required>
            <QuestionnaireTitle>What should the agent work on?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="fix">Fix the failing tests</QuestionnaireChoice>
              <QuestionnaireChoice value="refactor">Refactor the data layer</QuestionnaireChoice>
              <QuestionnaireChoice value="docs">Update the integration guide</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="output" required>
            <QuestionnaireTitle>What should the final handoff include?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="summary">Summary only</QuestionnaireChoice>
              <QuestionnaireChoice value="files">Summary and changed files</QuestionnaireChoice>
              <QuestionnaireChoice value="review">Full review handoff</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
        </CardContent>
        <CardFooter>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireNext />
            <QuestionnaireSubmit>Create task</QuestionnaireSubmit>
          </QuestionnaireActions>
        </CardFooter>
      </Card>
    </Questionnaire>
  )
}
