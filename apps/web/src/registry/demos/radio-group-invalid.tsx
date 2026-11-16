import { Field, FieldLabel, FieldError } from "@ui/base/field"
import { RadioGroup, RadioGroupItem } from "@ui/base/radio-group"
import { Label } from "@ui/base/label"
import { HStack, VStack } from "@ui/base/stack"
const channels = [
  { id: "email", label: "Email" },
  { id: "sms", label: "Text message" },
  { id: "both", label: "Email and text" },
]
function Options({ bare = false }: { bare?: boolean }) {
  return (
    <RadioGroup aria-label={bare ? "Run alerts" : undefined}>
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
        <FieldLabel>Run alerts</FieldLabel>
        <Options />
        <FieldError>Choose where run alerts should go.</FieldError>
      </Field>
    </VStack>
  )
}
