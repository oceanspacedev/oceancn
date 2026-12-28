<script setup lang="ts">
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@oceancn/vue/input-otp"
import { Label } from "@oceancn/vue/label"
</script>

<template>
  <div class="grid gap-2">
    <Label for="kode-vue">Kode verifikasi</Label>
    <InputOTP id="kode-vue" :maxlength="6">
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
