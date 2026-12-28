<script lang="ts">
  import InfoIcon from "phosphor-svelte/lib/InfoIcon"
  import WarningCircleIcon from "phosphor-svelte/lib/WarningCircleIcon"
  import { Alert, AlertDescription, AlertTitle } from "@oceancn/svelte/alert"
</script>

<div class="grid w-full max-w-md gap-3">
  <Alert>
    <InfoIcon />
    <AlertTitle>Versi baru tersedia</AlertTitle>
    <AlertDescription>Muat ulang halaman untuk memakai versi terbaru.</AlertDescription>
  </Alert>
  <Alert variant="destructive">
    <WarningCircleIcon />
    <AlertTitle>Pembayaran gagal</AlertTitle>
    <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
  </Alert>
</div>
