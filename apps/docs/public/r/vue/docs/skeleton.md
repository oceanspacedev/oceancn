# Skeleton (Vue)

Pengganti sementara saat konten dimuat.

Pasang: `npx -y oceancn@latest add skeleton`

```ts
import { Skeleton } from "@/components/ui/skeleton"
```

## Contoh

```vue
<script setup lang="ts">
import { Skeleton } from "@/components/ui/skeleton"
</script>

<template>
  <div class="flex w-full max-w-sm items-center gap-3">
    <Skeleton class="size-10 rounded-full" />
    <div class="grid flex-1 gap-2">
      <Skeleton class="h-3 w-2/3" />
      <Skeleton class="h-3 w-full" />
    </div>
  </div>
</template>
```

### Kartu

```vue
<script setup lang="ts">
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
</script>

<template>
  <Card class="w-full max-w-xs">
    <CardHeader>
      <Skeleton class="h-4 w-1/2" />
      <Skeleton class="h-3 w-3/4" />
    </CardHeader>
    <CardContent>
      <Skeleton class="h-24 w-full" />
    </CardContent>
  </Card>
</template>
```
