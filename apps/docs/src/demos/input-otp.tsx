import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@oceanui/react/input-otp"
import { Label } from "@oceanui/react/label"

export default function InputOtpDemo() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="kode-react">Kode verifikasi</Label>
      <InputOTP id="kode-react" maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <p className="text-muted-foreground text-[13px]">Kami kirim enam angka ke email Anda.</p>
    </div>
  )
}
