import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@ui/base/input-otp"
import type { PlaygroundValues } from "@/lib/playground"
import type controls from "./input-otp.controls"

export default function InputOTPPlayground(props: PlaygroundValues<typeof controls>) {
  return (
    <InputOTP length={6} defaultValue="482915" aria-label="Verification code" {...props}>
      <InputOTPGroup>
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
      </InputOTPGroup>
    </InputOTP>
  )
}
