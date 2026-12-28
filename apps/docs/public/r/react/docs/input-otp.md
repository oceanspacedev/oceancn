# Input OTP (React)

Isian kode sekali pakai, satu kotak per angka.

Pasang: `npx -y oceancn@latest add input-otp`

```ts
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"
```

## Contoh

```tsx
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"

export default function InputOtpDemo() {
  return (
    <div className="grid gap-2">
      <Label htmlFor="kode">Kode verifikasi</Label>
      <InputOTP id="kode" maxLength={6}>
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
```

## Referensi

- Keadaan awal: `defaultValue`
- Baca dan ubah dari kode: `value, onChange`
