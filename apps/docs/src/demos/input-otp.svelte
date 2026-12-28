<script lang="ts">
  import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@oceanui/svelte/input-otp"
  import { Label } from "@oceanui/svelte/label"
</script>

<div class="grid gap-2">
  <Label for="kode-svelte">Kode verifikasi</Label>
  <InputOTP id="kode-svelte" maxlength={6}>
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
