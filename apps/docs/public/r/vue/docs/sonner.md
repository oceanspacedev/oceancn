# Sonner (Vue)

Pesan singkat dengan pustaka Sonner.

Pasang: `npx -y oceancn@latest add sonner`

```ts
import { Toaster } from "@/components/ui/sonner"
```

## Contoh

```vue
<script setup lang="ts">
import { toast } from "vue-sonner"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"

function send() {
  toast("Faktur dikirim", {
    description: "INV-012 ke Bumi Raya",
    action: { label: "Urungkan", onClick: () => toast("Pengiriman dibatalkan") },
  })
}
</script>

<template>
  <div class="flex flex-wrap justify-center gap-2">
    <Button variant="secondary" @click="send">Kirim faktur</Button>
    <Button variant="secondary" @click="toast.success('Perubahan tersimpan')">Berhasil</Button>
    <Button variant="secondary" @click="toast.warning('Kuota hampir habis')">Peringatan</Button>
    <Button variant="secondary" @click="toast.error('Pembayaran gagal')">Gagal</Button>
    <Toaster />
  </div>
</template>
```
