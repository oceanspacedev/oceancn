# Input OTP (Vue)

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

```vue
<script setup lang="ts">
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
</script>

<template>
  <div class="grid gap-2">
    <Label for="kode">Kode verifikasi</Label>
    <InputOTP id="kode" :maxlength="6">
      <InputOTPGroup>
        <InputOTPSlot :index="0" />
        <InputOTPSlot :index="1" />
        <InputOTPSlot :index="2" />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot :index="3" />
        <InputOTPSlot :index="4" />
        <InputOTPSlot :index="5" />
      </InputOTPGroup>
    </InputOTP>
    <p class="text-muted-foreground text-[13px]">Kami kirim enam angka ke email Anda.</p>
  </div>
</template>
```

## Referensi

- Keadaan awal: `default-value`
- Baca dan ubah dari kode: `v-model`
