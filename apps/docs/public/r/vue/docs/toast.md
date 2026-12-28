# Toast (Vue)

Pesan singkat yang hilang sendiri.

Pasang: `npx -y oceancn@latest add toast`

```ts
import { Toaster } from "@/components/ui/toast"
```

## Contoh

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button"
import { toast, Toaster } from "@/components/ui/toast"

function send() {
  const id = toast.add({
    title: "Faktur dikirim",
    description: "INV-012 ke Bumi Raya",
    actionProps: { label: "Urungkan", altText: "Urungkan pengiriman", onClick: () => toast.close(id) },
  })
}
</script>

<template>
  <div class="flex flex-wrap justify-center gap-2">
    <Button variant="secondary" @click="send">Kirim faktur</Button>
    <Button
      variant="secondary"
      @click="toast.add({ title: 'Perubahan tersimpan', status: 'success' })"
    >
      Berhasil
    </Button>
    <Button
      variant="secondary"
      @click="toast.add({ title: 'Kuota hampir habis', status: 'warning' })"
    >
      Peringatan
    </Button>
    <Button
      variant="secondary"
      @click="toast.add({ title: 'Pembayaran gagal', status: 'error' })"
    >
      Gagal
    </Button>
    <Toaster />
  </div>
</template>
```
