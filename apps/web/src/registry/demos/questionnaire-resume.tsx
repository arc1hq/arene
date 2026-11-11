"use client"

import type { FormEvent } from "react"
import { Button } from "@ui/base/button"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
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
  { name: "change", required: true },
  { name: "verification", required: true },
  { name: "notes" },
]

export default function QuestionnaireResume() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Draft updated",
      description: `Migration: ${answers.get("change") ?? "None"} · Verification: ${
        answers.getAll("verification").join(", ") || "None"
      } · Notes: ${answers.get("notes") || "None"}`,
    })
  }

  return (
    <Questionnaire
      defaultItem="verification"
      items={items}
      onReset={() => toast.add({ title: "Saved answers restored" })}
      onSubmit={handleSubmit}
      xstyle={widths.md}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="change" required>
        <QuestionnaireTitle>What kind of migration is this?</QuestionnaireTitle>
        <QuestionnaireDescription>
          This answer was saved during the previous session.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="incremental" defaultChecked>
            Incremental migration
          </QuestionnaireChoice>
          <QuestionnaireChoice value="cutover">Single cutover</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="verification" multiple required>
        <QuestionnaireTitle>How should the migration be verified?</QuestionnaireTitle>
        <QuestionnaireDescription>
          These checks were selected during the previous session.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="tests" defaultChecked>
            Run migration tests
          </QuestionnaireChoice>
          <QuestionnaireChoice value="typecheck" defaultChecked>
            Run the typecheck
          </QuestionnaireChoice>
          <QuestionnaireChoice value="manual">Perform a manual smoke test</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="notes">
        <QuestionnaireTitle>Anything else the agent should remember?</QuestionnaireTitle>
        <QuestionnaireDescription>This note was saved with the draft.</QuestionnaireDescription>
        <QuestionnaireInput
          aria-label="Saved migration note"
          defaultValue="Keep the existing public API stable."
        />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <Button type="reset" variant="ghost">
          Reset
        </Button>
        <QuestionnaireNext />
        <QuestionnaireSubmit>Update draft</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
