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
    choices: [{ value: "inspect" }, { value: "tests" }, { value: "patch" }],
  },
] as const

type Mode = QuestionnaireShortcutMode | "none"

export default function QuestionnaireShortcuts() {
  const [mode, setMode] = useState<Mode>("letters")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const action = new FormData(event.currentTarget).get("action")
    toast.add({ title: "Next action selected", description: String(action ?? "None") })
  }

  return (
    <VStack gap={6} align="start" xstyle={widths.md}>
      <ToggleGroup
        aria-label="Shortcut style"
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
          <QuestionnaireTitle>What should the agent do next?</QuestionnaireTitle>
          <QuestionnaireDescription>
            Press the key shown on an answer, or move between answers with the arrow keys.
          </QuestionnaireDescription>
          <QuestionnaireChoices>
            <QuestionnaireChoice value="inspect">Inspect the implementation</QuestionnaireChoice>
            <QuestionnaireChoice value="tests">Run the relevant tests</QuestionnaireChoice>
            <QuestionnaireChoice value="patch">Prepare the patch</QuestionnaireChoice>
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
        <QuestionnaireActions>
          <QuestionnaireSubmit>Confirm action</QuestionnaireSubmit>
        </QuestionnaireActions>
      </Questionnaire>
    </VStack>
  )
}
