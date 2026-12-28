# Alert (Svelte)

Pesan penting di dalam halaman.

Pasang: `npx -y oceancn@latest add alert`

```ts
import { Alert, AlertTitle, AlertDescription, AlertAction } from "@/components/ui/alert"
```

## Contoh

```svelte
<script lang="ts">
  import InfoIcon from "phosphor-svelte/lib/InfoIcon"
  import WarningCircleIcon from "phosphor-svelte/lib/WarningCircleIcon"
  import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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
```

### Kesalahan

```svelte
<script lang="ts">
  import WarningCircleIcon from "phosphor-svelte/lib/WarningCircleIcon"
  import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
</script>

<Alert variant="destructive" class="max-w-md">
  <WarningCircleIcon />
  <AlertTitle>Pembayaran gagal</AlertTitle>
  <AlertDescription>Periksa kartu Anda, lalu coba lagi.</AlertDescription>
</Alert>
```

### Singkat

Judul saja sudah cukup kalau pesannya satu kalimat.

```svelte
<script lang="ts">
  import CheckCircleIcon from "phosphor-svelte/lib/CheckCircleIcon"
  import { Alert, AlertTitle } from "@/components/ui/alert"
</script>

<Alert class="max-w-md">
  <CheckCircleIcon />
  <AlertTitle>Perubahan sudah disimpan.</AlertTitle>
</Alert>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Alert | `variant` | `"default" \| "destructive"` | `default` | Gaya tampilan |
