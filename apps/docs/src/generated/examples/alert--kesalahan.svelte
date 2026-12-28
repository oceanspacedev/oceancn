<script lang="ts">
  import WarningCircleIcon from "phosphor-svelte/lib/WarningCircleIcon"
  import { Alert, AlertDescription, AlertTitle } from "@oceancn/svelte/alert"
</script>

<Alert variant="destructive" class="max-w-md">
  <WarningCircleIcon />
  <AlertTitle>Pembayaran gagal</AlertTitle>
  <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
</Alert>
