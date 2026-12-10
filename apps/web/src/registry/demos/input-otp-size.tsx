import { InputOTP, InputOTPGroup, InputOTPSlot } from "@ui/base/input-otp"
import { VStack } from "@ui/base/stack"

export default function InputOTPSize() {
  return (
    <VStack gap={3}>
      {(["sm", "default"] as const).map((size) => (
        <InputOTP
          key={size}
          size={size}
          length={4}
          aria-label={size === "sm" ? "Small code" : "Default code"}
        >
          <InputOTPGroup>
            {[0, 1, 2, 3].map((i) => (
              <InputOTPSlot key={i} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      ))}
    </VStack>
  )
}
