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
  QuestionnaireSubmit,
  QuestionnaireTitle,
  type QuestionnaireShortcutMode,
} from "@ui/base/questionnaire"
import { VStack } from "@ui/base/stack"
import { toast } from "@ui/base/toast"
import { ToggleGroup, ToggleGroupItem } from "@ui/base/toggle-group"
import { widths } from "@ui/theme/widths"

const items = [
  {
    name: "action",
    required: true,
    choices: [{ value: "trace" }, { value: "rerun" }, { value: "fix" }],
  },
] as const

type Mode = QuestionnaireShortcutMode | "none"

export default function QuestionnaireShortcuts() {
  const [mode, setMode] = useState<Mode>("letters")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const action = new FormData(event.currentTarget).get("action")
    toast.add({ title: "Step chosen", description: String(action ?? "None") })
  }

  return (
    <VStack gap={6} align="start" xstyle={widths.md}>
      <ToggleGroup
        aria-label="Key hints"
        size="sm"
        spacing={0}
        value={[mode]}
        onValueChange={(value) => value[0] && setMode(value[0] as Mode)}
      >
        <ToggleGroupItem value="none">None</ToggleGroupItem>
        <ToggleGroupItem value="letters">Letters</ToggleGroupItem>
        <ToggleGroupItem value="numbers">Numbers</ToggleGroupItem>
      </ToggleGroup>
      <Questionnaire
        items={items}
        shortcuts={mode === "none" ? undefined : mode}
        onSubmit={handleSubmit}
      >
        <QuestionnaireItem name="action" required>
          <QuestionnaireTitle>Which step should come next?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Press an answer's key, or use the arrow keys to move between answers.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="trace">Read the stack trace</QuestionnaireChoice>
            <QuestionnaireChoice value="rerun">Rerun the failing test</QuestionnaireChoice>
            <QuestionnaireChoice value="fix">Write a fix</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnaireSubmit>Choose step</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    </VStack>
  )
}
