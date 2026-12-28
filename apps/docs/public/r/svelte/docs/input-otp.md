# Input OTP (Svelte)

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

```svelte
<script lang="ts">
  import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
  import { Label } from "@/components/ui/label"
</script>

<div class="grid gap-2">
  <Label for="kode">Kode verifikasi</Label>
  <InputOTP id="kode" maxlength={6}>
    {#snippet children({ cells })}
      <InputOTPGroup>
        {#each cells.slice(0, 3) as cell (cell)}
          <InputOTPSlot {cell} />
        {/each}
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        {#each cells.slice(3) as cell (cell)}
          <InputOTPSlot {cell} />
        {/each}
      </InputOTPGroup>
    {/snippet}
  </InputOTP>
  <p class="text-muted-foreground text-[13px]">Kami kirim enam angka ke email Anda.</p>
</div>
```

## Referensi

- Keadaan awal: `value`
- Baca dan ubah dari kode: `bind:value`
