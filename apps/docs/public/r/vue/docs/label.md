# Label (Vue)

Nama untuk sebuah isian.

Pasang: `npx -y oceancn@latest add label`

```ts
import { Label } from "@/components/ui/label"
```

## Contoh

```vue
<script setup lang="ts">
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <div class="grid gap-2">
      <Label for="label-email">Email</Label>
      <Input id="label-email" type="email" placeholder="nama@contoh.com" />
    </div>
    <Label>
      <Checkbox />
      Ingat saya di perangkat ini
    </Label>
  </div>
</template>
```

### Untuk checkbox

Letakkan kontrolnya di dalam label, supaya teksnya ikut bisa diklik.

```vue
<script setup lang="ts">
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
</script>

<template>
  <Label>
    <Checkbox />
    Ingat perangkat ini
  </Label>
</template>
```
