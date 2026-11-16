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
      title: "Draft saved",
      description: `Rollout: ${answers.get("change") ?? "None"} · Checks: ${
        answers.getAll("verification").join(", ") || "None"
      } · Note: ${answers.get("notes") || "None"}`,
    })
  }

  return (
    <Questionnaire
      defaultItem="verification"
      items={items}
      onReset={() => toast.add({ title: "Back to the saved draft" })}
      onSubmit={handleSubmit}
      xstyle={widths.md}
    >
      <QuestionnaireProgress />
      <QuestionnaireItem name="change" required>
        <QuestionnaireTitle>How should the rename roll out?</QuestionnaireTitle>
        <QuestionnaireDescription>You gave this answer last time.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="gradual" defaultChecked>
            Over several releases
          </QuestionnaireChoice>
          <QuestionnaireChoice value="once">All in one release</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="verification" multiple required>
        <QuestionnaireTitle>How should the agent confirm the rename works?</QuestionnaireTitle>
        <QuestionnaireDescription>You picked these checks last time.</QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="tests" defaultChecked>
            Run the unit tests
          </QuestionnaireChoice>
          <QuestionnaireChoice value="typecheck" defaultChecked>
            Run tsc --noEmit
          </QuestionnaireChoice>
          <QuestionnaireChoice value="manual">Click through the app by hand</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="notes">
        <QuestionnaireTitle>Anything else the agent should know?</QuestionnaireTitle>
        <QuestionnaireDescription>This note came from the saved draft.</QuestionnaireDescription>
        <QuestionnaireInput
          aria-label="Note from the draft"
          defaultValue="Leave the exported type names as they are."
        />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <Button type="reset" variant="ghost">
          Reset
        </Button>
        <QuestionnaireNext />
        <QuestionnaireSubmit>Save draft</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
