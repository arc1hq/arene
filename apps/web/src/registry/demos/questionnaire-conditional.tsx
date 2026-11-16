"use client"

import { useMemo, useState, type FormEvent } from "react"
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
import { toast } from "@ui/base/toast"
import { widths } from "@ui/theme/widths"

export default function QuestionnaireConditional() {
  const [runtime, setRuntime] = useState("local")
  const items = useMemo(
    () => [
      { name: "runtime", required: true },
      { name: "size", required: true, disabled: runtime !== "remote" },
      { name: "approval", required: true },
    ],
    [runtime],
  )

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Run setup saved",
      description: `Machine: ${answers.get("runtime")} · Size: ${
        answers.get("size") ?? "Not applicable"
      } · Pause: ${answers.get("approval")}`,
    })
  }

  return (
    <Questionnaire items={items} onSubmit={handleSubmit} xstyle={widths.md}>
      <QuestionnaireProgress />
      <QuestionnaireItem name="runtime" required>
        <QuestionnaireTitle>Which machine should the agent use?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Picking a remote machine adds a question about its size.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice
            value="local"
            checked={runtime === "local"}
            onChange={() => setRuntime("local")}
          >
            This computer
          </QuestionnaireChoice>
          <QuestionnaireChoice
            value="remote"
            checked={runtime === "remote"}
            onChange={() => setRuntime("remote")}
          >
            A remote machine
          </QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="size" required disabled={runtime !== "remote"}>
        <QuestionnaireTitle>How large should the machine be?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="small">2 cores, 4 GB</QuestionnaireChoice>
          <QuestionnaireChoice value="medium">4 cores, 16 GB</QuestionnaireChoice>
          <QuestionnaireChoice value="large">16 cores, 64 GB</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="approval" required>
        <QuestionnaireTitle>When should the agent stop and check with you?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="install">Before installing packages</QuestionnaireChoice>
          <QuestionnaireChoice value="push">Before pushing commits</QuestionnaireChoice>
          <QuestionnaireChoice value="never">Never, run to the end</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Save setup</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
