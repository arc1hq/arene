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
    choices: [{ value: "crash" }, { value: "timeout" }, { value: "links" }],
  },
  {
    name: "output",
    required: true,
    choices: [{ value: "notes" }, { value: "patch" }, { value: "pr" }],
  },
] as const

export default function QuestionnaireCard() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Task assigned",
      description: `Issue: ${answers.get("task")} · Hand back: ${answers.get("output")}`,
    })
  }

  return (
    <Questionnaire items={items} shortcuts="numbers" onSubmit={handleSubmit} xstyle={widths.md}>
      <Card>
        <CardHeader>
          <CardTitle>Assign a task</CardTitle>
          <CardDescription>Answer two questions to brief the agent.</CardDescription>
          <CardAction>
            <QuestionnaireProgress />
          </CardAction>
        </CardHeader>
        <CardContent>
          <QuestionnaireItem name="task" required>
            <QuestionnaireTitle>Which issue should the agent pick up?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="crash">The crash on sign-out</QuestionnaireChoice>
              <QuestionnaireChoice value="timeout">The CSV export timeout</QuestionnaireChoice>
              <QuestionnaireChoice value="links">The broken links in the docs</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="output" required>
            <QuestionnaireTitle>What should it hand back?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="notes">Written findings</QuestionnaireChoice>
              <QuestionnaireChoice value="patch">A patch with tests</QuestionnaireChoice>
              <QuestionnaireChoice value="pr">A pull request</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
        </CardContent>
        <CardFooter>
          <QuestionnaireActions>
            <QuestionnairePrevious />
            <QuestionnaireNext />
            <QuestionnaireSubmit>Assign task</QuestionnaireSubmit>
          </QuestionnaireActions>
        </CardFooter>
      </Card>
    </Questionnaire>
  )
}
