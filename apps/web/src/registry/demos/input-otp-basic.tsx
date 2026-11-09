import { InputOTP, InputOTPGroup, InputOTPSlot } from "@ui/base/input-otp"

export default function InputOTPBasic() {
  return (
    <InputOTP length={4} aria-label="PIN">
      <InputOTPGroup>
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
        <InputOTPSlot />
      </InputOTPGroup>
    </InputOTP>
  )
}
