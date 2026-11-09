import { InputOTP, InputOTPGroup, InputOTPSlot } from "@ui/base/input-otp"
import { Label } from "@ui/base/label"
import { VStack } from "@ui/base/stack"

const types = ["numeric", "alpha", "alphanumeric"] as const

export default function InputOTPValidation() {
  return (
    <VStack gap={4}>
      {types.map((validationType) => (
        <VStack key={validationType} gap={2}>
          <Label>{validationType}</Label>
          <InputOTP length={4} validationType={validationType} aria-label={validationType}>
            <InputOTPGroup>
              <InputOTPSlot />
              <InputOTPSlot />
              <InputOTPSlot />
              <InputOTPSlot />
            </InputOTPGroup>
          </InputOTP>
        </VStack>
      ))}
    </VStack>
  )
}
