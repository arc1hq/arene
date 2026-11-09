import { Field, FieldLabel, FieldError } from "@ui/base/field"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"
import { Label } from "@ui/base/label"
import { HStack, VStack } from "@ui/base/stack"
const channels = [
  { id: "email", label: "Email only" },
  { id: "sms", label: "SMS only" },
  { id: "both", label: "Email and SMS" },
]
function Options({ bare = false }: { bare?: boolean }) {
  return (
    <RadioGroup aria-label={bare ? "Notification preferences" : undefined}>
      {channels.map((channel) => (
        <HStack key={channel.id} gap={2} align="center">
          <RadioGroupItem
            value={channel.id}
            id={`${bare ? "bare" : "field"}-notify-${channel.id}`}
            aria-invalid={bare || undefined}
          />
          <Label htmlFor={`${bare ? "bare" : "field"}-notify-${channel.id}`}>{channel.label}</Label>
        </HStack>
      ))}
    </RadioGroup>
  )
}
export default function RadioGroupInvalid() {
  return (
    <VStack gap={5}>
      <Options bare />
      <Field invalid>
        <FieldLabel>Notification preferences</FieldLabel>
        <Options />
        <FieldError>Pick a notification channel to continue.</FieldError>
      </Field>
    </VStack>
  )
}
