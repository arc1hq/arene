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
import { HStack } from "@ui/base/stack"
import { Text } from "@ui/base/text"
import { toast } from "@ui/base/toast"
import { widths } from "@ui/theme/widths"

const items = [
  { name: "scope", required: true, label: "Files" },
  { name: "checks", required: true, label: "Checks" },
  { name: "output", required: true, label: "Report" },
]

export default function QuestionnaireControlled() {
  const [item, setItem] = useState("scope")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Agent settings saved",
      description: `Files: ${answers.get("scope")} · Checks: ${answers.get("checks")} · Report: ${answers.get("output")}`,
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
      <HStack justify="between" align="center" gap={2}>
        <QuestionnaireProgress />
        <Text size="sm" tone="muted" render={<output />}>
          {items.find(({ name }) => name === item)?.label}
        </Text>
      </HStack>
      <QuestionnaireItem name="scope" required>
        <QuestionnaireTitle>Which files can the agent edit?</QuestionnaireTitle>
        <QuestionnaireDescription>
          The active question lives in the host's state, shown above.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="file">The one file named in the issue</QuestionnaireChoice>
          <QuestionnaireChoice value="folder">Every file in its folder</QuestionnaireChoice>
          <QuestionnaireChoice value="package">Anything in the package</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="checks" required>
        <QuestionnaireTitle>Which checks have to pass?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="lint">Lint</QuestionnaireChoice>
          <QuestionnaireChoice value="tests">Lint and tests</QuestionnaireChoice>
          <QuestionnaireChoice value="build">Lint, tests and a build</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="output" required>
        <QuestionnaireTitle>How should the agent report back?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="note">A short note</QuestionnaireChoice>
          <QuestionnaireChoice value="list">A list of the changes</QuestionnaireChoice>
          <QuestionnaireChoice value="walkthrough">
            A walkthrough of each change
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Apply settings</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
