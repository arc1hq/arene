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
  { name: "scope", required: true },
  { name: "tests", required: true },
]

export default function QuestionnaireDialog() {
  const [open, setOpen] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const answers = new FormData(event.currentTarget)
    setOpen(false)
    toast.add({
      title: "Clarification sent",
      description: `Scope: ${answers.get("scope")} · Verification: ${answers.get("tests")}`,
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Open clarification</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Before the agent starts</DialogTitle>
          <DialogDescription>Answer two questions to set the scope of the run.</DialogDescription>
        </DialogHeader>
        <Questionnaire items={items} onSubmit={handleSubmit}>
          <QuestionnaireProgress />
          <QuestionnaireItem name="scope" required>
            <QuestionnaireTitle>Which files are in scope?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="component">Component only</QuestionnaireChoice>
              <QuestionnaireChoice value="feature">Complete feature directory</QuestionnaireChoice>
              <QuestionnaireChoice value="workspace">
                Any related workspace file
              </QuestionnaireChoice>
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
          <QuestionnaireItem name="tests" required>
            <QuestionnaireTitle>How much verification is needed?</QuestionnaireTitle>
            <QuestionnaireChoices>
              <QuestionnaireChoice value="targeted">Targeted tests</QuestionnaireChoice>
              <QuestionnaireChoice value="package">Package tests</QuestionnaireChoice>
              <QuestionnaireChoice value="full">Full workspace verification</QuestionnaireChoice>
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
