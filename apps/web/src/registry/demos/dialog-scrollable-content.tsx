import { Button } from "@ui/base/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/base/dialog"
import { VStack } from "@ui/base/stack"

const clauses = [
  "You may use the service for any lawful purpose, on any number of projects.",
  "Accounts are personal. Do not share credentials with anyone outside your team.",
  "We store usage data for ninety days, then delete it.",
  "Either party may end this agreement at any time, with no notice period.",
  "Fees already paid for the current billing period are not refunded.",
  "We may update these terms, and will announce any change two weeks ahead.",
  "The service is provided as is, without warranty of any kind.",
  "These terms are governed by the laws of the jurisdiction you signed up from.",
]

export default function DialogScrollableContentDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Read terms</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Terms of service</DialogTitle>
          <DialogDescription>Last updated 14 September 2026.</DialogDescription>
        </DialogHeader>
        <VStack gap={3}>
          {clauses.map((clause, index) => (
            <p key={clause}>
              {index + 1}. {clause}
            </p>
          ))}
        </VStack>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  )
}
