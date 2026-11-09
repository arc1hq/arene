import { InputOTP, InputOTPGroup, InputOTPSlot } from "@ui/base/input-otp"
import { Field, FieldLabel, FieldError } from "@ui/base/field"
import { VStack } from "@ui/base/stack"

export default function InputOTPInvalid() {
  return (
    <VStack gap={5}>
      <VStack gap={2}>
        <InputOTP
          length={4}
          defaultValue="1234"
          aria-label="Verification code"
          aria-describedby="otp-bare-error"
        >
          <InputOTPGroup>
            {[0, 1, 2, 3].map((i) => (
              <InputOTPSlot key={i} aria-invalid />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <FieldError id="otp-bare-error">That code has expired. Request a new one.</FieldError>
      </VStack>
      <Field invalid>
        <FieldLabel>Verification code</FieldLabel>
        <InputOTP length={4} defaultValue="1234">
          <InputOTPGroup>
            {[0, 1, 2, 3].map((i) => (
              <InputOTPSlot key={i} />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <FieldError>That code has expired. Request a new one.</FieldError>
      </Field>
    </VStack>
  )
}
