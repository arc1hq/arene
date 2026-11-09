import { VStack } from "@ui/base/stack"
import { Field, FieldLabel } from "@ui/base/field"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@ui/base/input-otp"

function BareDisabled() {
  return (
    <InputOTP length={4} disabled defaultValue="8140" aria-label="Verification code">
      <InputOTPGroup>
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
      </InputOTPGroup>
    </InputOTP>
  )
}

export default function DisabledExample() {
  return (
    <VStack gap={5}>
      <BareDisabled />
      <Field disabled>
        <FieldLabel>Verification code</FieldLabel>
        <InputOTP length={4} defaultValue="8140">
          <InputOTPGroup>
            {[0, 1, 2, 3].map((i) => (
              <InputOTPSlot key={i} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </Field>
    </VStack>
  )
}
