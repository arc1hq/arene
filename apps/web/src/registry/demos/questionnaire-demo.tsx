"use client"

import type { FormEvent } from "react"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@ui/base/questionnaire"
import { Text } from "@ui/base/text"
import { toast } from "@ui/base/toast"
import { widths } from "@ui/theme/widths"

const items = [
  {
    name: "direction",
    required: true,
    title: "What should the agent build next?",
    description: "Choose a direction or describe another task.",
    choices: [
      {
        value: "tool-calls",
        label: "Tool call timeline",
        description: "Show what the agent ran and what came back.",
      },
      {
        value: "approvals",
        label: "Approval checkpoints",
        description: "Ask before sensitive or destructive actions.",
      },
      {
        value: "handoffs",
        label: "Sub-agent handoffs",
        description: "Make delegated work and results easier to follow.",
      },
    ],
    input: { label: "Another agent feature", placeholder: "Describe another feature…" },
  },
  {
    name: "signals",
    required: false,
    multiple: true,
    title: "What should every progress update include?",
    description: "Select all that apply, or skip this question.",
    choices: [
      { value: "progress", label: "Progress" },
      { value: "decisions", label: "Decisions" },
      { value: "risks", label: "Risks" },
      { value: "next-step", label: "Next step" },
    ],
  },
  {
    name: "timing",
    required: true,
    title: "When should work begin?",
    description: "Choose when the agent should begin the work.",
    choices: [
      { value: "now", label: "Start now" },
      { value: "next-cycle", label: "Next development cycle" },
      { value: "backlog", label: "Add it to the backlog" },
    ],
  },
] as const

export default function QuestionnaireDemo() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Agent plan saved",
      description: `Direction: ${answers.get("direction") ?? "None"} · Signals: ${
        answers.getAll("signals").join(", ") || "None"
      } · Timing: ${answers.get("timing") ?? "None"}`,
    })
  }

  return (
    <Questionnaire items={items} shortcuts="letters" onSubmit={handleSubmit} xstyle={widths.md}>
      <QuestionnaireProgress />
      {items.map((question) => (
        <QuestionnaireItem
          key={question.name}
          name={question.name}
          required={question.required}
          multiple={"multiple" in question && question.multiple}
        >
          <QuestionnaireTitle>{question.title}</QuestionnaireTitle>
          <QuestionnaireDescription>{question.description}</QuestionnaireDescription>
          <QuestionnaireChoices>
            {question.choices.map((choice) => (
              <QuestionnaireChoice key={choice.value} value={choice.value}>
                {"description" in choice ? (
                  <>
                    <Text weight="medium">{choice.label}</Text>
                    <QuestionnaireChoiceDescription>
                      {choice.description}
                    </QuestionnaireChoiceDescription>
                  </>
                ) : (
                  choice.label
                )}
              </QuestionnaireChoice>
            ))}
            {"input" in question && (
              <QuestionnaireInput
                aria-label={question.input.label}
                placeholder={question.input.placeholder}
              />
            )}
          </QuestionnaireChoices>
          <QuestionnaireError />
        </QuestionnaireItem>
      ))}
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireSkip />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Save plan</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
