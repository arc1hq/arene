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
  { name: "scope", required: true, label: "Change scope" },
  { name: "checks", required: true, label: "Verification" },
  { name: "output", required: true, label: "Final output" },
]

export default function QuestionnaireControlled() {
  const [item, setItem] = useState("scope")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Agent workflow configured",
      description: `Scope: ${answers.get("scope")} · Verification: ${answers.get("checks")} · Output: ${answers.get("output")}`,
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
        <QuestionnaireTitle>What may the agent change?</QuestionnaireTitle>
        <QuestionnaireDescription>
          The host stores the active item while the questionnaire navigates.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="component">Only the target component</QuestionnaireChoice>
          <QuestionnaireChoice value="tests">Component and related tests</QuestionnaireChoice>
          <QuestionnaireChoice value="feature">The complete feature area</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="checks" required>
        <QuestionnaireTitle>Which verification level should it use?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="targeted">Targeted tests</QuestionnaireChoice>
          <QuestionnaireChoice value="package">Package tests and typecheck</QuestionnaireChoice>
          <QuestionnaireChoice value="full">Full workspace verification</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="output" required>
        <QuestionnaireTitle>What should the agent return when finished?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="summary">Concise summary</QuestionnaireChoice>
          <QuestionnaireChoice value="diff">Summary with changed files</QuestionnaireChoice>
          <QuestionnaireChoice value="handoff">Detailed implementation handoff</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Save workflow</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
