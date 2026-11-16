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
    name: "problem",
    required: true,
    title: "Which problem should the agent tackle first?",
    description: "Pick one, or write in a different problem.",
    choices: [
      {
        value: "flaky-tests",
        label: "Flaky tests",
        description: "Find the tests that fail at random and fix them.",
      },
      {
        value: "slow-build",
        label: "Slow builds",
        description: "Profile the build and cut its slowest steps.",
      },
      {
        value: "type-errors",
        label: "Type errors",
        description: "Clear the errors left over from the last upgrade.",
      },
    ],
    input: { label: "Another problem", placeholder: "Describe a different problem…" },
  },
  {
    name: "report",
    required: false,
    multiple: true,
    title: "What should the agent report back?",
    description: "Pick any number of these, or skip the question.",
    choices: [
      { value: "cause", label: "Root cause" },
      { value: "files", label: "Files changed" },
      { value: "tests", label: "Test results" },
      { value: "questions", label: "Open questions" },
    ],
  },
  {
    name: "urgency",
    required: true,
    title: "How soon is this needed?",
    description: "The agent schedules the work around your answer.",
    choices: [
      { value: "today", label: "Today" },
      { value: "this-week", label: "Some time this week" },
      { value: "later", label: "Whenever there is time" },
    ],
  },
] as const

export default function QuestionnaireDemo() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Request sent",
      description: `Problem: ${answers.get("problem") ?? "None"} · Report: ${
        answers.getAll("report").join(", ") || "None"
      } · Needed: ${answers.get("urgency") ?? "None"}`,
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
        <QuestionnaireSubmit>Send request</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
