"use client"

import type { FormEvent } from "react"
import * as stylex from "@stylexjs/stylex"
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
import { HStack } from "@ui/base/stack"
import { toast } from "@ui/base/toast"
import { color, duration, ease, radius, shadow, space } from "@ui/theme/tokens.stylex"
import { widths } from "@ui/theme/widths"

const styles = stylex.create({
  progress: {
    display: "flex",
    flexDirection: "column",
    gap: space.s2,
    width: "100%",
  },
  segment: {
    flexGrow: 1,
    height: space.s1_5,
    borderRadius: radius.full,
    backgroundColor: color.muted,
    boxShadow: shadow.groove,
    transitionProperty: "background-color",
    transitionDuration: duration.color,
    transitionTimingFunction: ease.standard,
  },
  segmentDone: { backgroundColor: color.primary },
})

const items = [
  { name: "scope", required: true },
  { name: "strategy", required: true },
  { name: "tests", required: true },
  { name: "delivery", required: true },
]

export default function QuestionnaireProgressDemo() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    toast.add({
      title: "Pull request plan ready",
      description: items.map(({ name }) => answers.get(name)).join(" · "),
    })
  }

  return (
    <Questionnaire items={items} onSubmit={handleSubmit} xstyle={widths.md}>
      <QuestionnaireProgress
        xstyle={styles.progress}
        render={(props, state) => (
          <div {...props}>
            <HStack gap={1} aria-hidden="true">
              {Array.from({ length: state.total }, (_, index) => (
                <span
                  key={index}
                  {...stylex.props(styles.segment, index < state.current && styles.segmentDone)}
                />
              ))}
            </HStack>
            <span>
              Checkpoint {state.current} of {state.total}
            </span>
          </div>
        )}
      />
      <QuestionnaireItem name="scope" required>
        <QuestionnaireTitle>How large is the change?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="small">Small patch</QuestionnaireChoice>
          <QuestionnaireChoice value="medium">Feature-sized change</QuestionnaireChoice>
          <QuestionnaireChoice value="large">Cross-package change</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="strategy" required>
        <QuestionnaireTitle>How should commits be organized?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="single">Single commit</QuestionnaireChoice>
          <QuestionnaireChoice value="logical">Logical commits</QuestionnaireChoice>
          <QuestionnaireChoice value="squash">Squash before review</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="tests" required>
        <QuestionnaireTitle>Which tests should run?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="targeted">Targeted tests</QuestionnaireChoice>
          <QuestionnaireChoice value="package">Package suite</QuestionnaireChoice>
          <QuestionnaireChoice value="workspace">Full workspace</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireItem name="delivery" required>
        <QuestionnaireTitle>How should the work be delivered?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="patch">Patch only</QuestionnaireChoice>
          <QuestionnaireChoice value="commit">Committed locally</QuestionnaireChoice>
          <QuestionnaireChoice value="branch">Push a review branch</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit>Finish plan</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  )
}
