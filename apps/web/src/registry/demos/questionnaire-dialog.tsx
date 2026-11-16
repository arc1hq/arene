"use client"

import { useState, type FormEvent } from "react"
import { Button } from "@ui/base/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/base/dialog"
import {
  Questionnaire,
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
import { toast } from "@ui/base/toast"

const items = [
  { name: "reach", required: true },
  { name: "tests", required: true },
]

export default function QuestionnaireDialog() {
  const [open, setOpen] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    setOpen(false)
    toast.add({
      title: "Answers sent",
      description: `Packages: ${answers.get("reach")} · Tests: ${answers.get("tests")}`,
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Answer the agent</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>The agent has two questions</DialogTitle>
          <DialogDescription>Your answers decide how far the run can reach.</DialogDescription>
        </DialogHeader>
        <Questionnaire items={items} onSubmit={handleSubmit}>
          <QuestionnaireProgress />
          <QuestionnaireItem name="reach" required>
            <QuestionnaireTitle>May the agent edit other packages?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="none">No, stay in this package</QuestionnaireChoice>
              <QuestionnaireChoice value="shared">Only the shared utilities</QuestionnaireChoice>
              <QuestionnaireChoice value="any">Yes, any package</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="tests" required>
            <QuestionnaireTitle>Should the agent write new tests?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="none">No new tests</QuestionnaireChoice>
              <QuestionnaireChoice value="unit">Unit tests</QuestionnaireChoice>
              <QuestionnaireChoice value="both">Unit and integration tests</QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
            <QuestionnairePrevious />
            <QuestionnaireNext />
            <QuestionnaireSubmit>Send answers</QuestionnaireSubmit>
          </DialogFooter>
        </Questionnaire>
      </DialogContent>
    </Dialog>
  )
}
