# Avatar (Svelte)

Foto atau inisial seseorang.

Pasang: `npx -y oceancn@latest add avatar`

```ts
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
} from "@/components/ui/avatar"
```

## Contoh

```svelte
<script lang="ts">
  import { Avatar, AvatarFallback } from "@/components/ui/avatar"
</script>

<div class="flex items-center gap-3">
  <Avatar>
    <AvatarFallback>RA</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>BS</AvatarFallback>
  </Avatar>
</div>
```

### Ukuran

```svelte
<script lang="ts">
  import { Avatar, AvatarFallback } from "@/components/ui/avatar"
</script>

<div class="flex items-center gap-3">
  <Avatar size="sm">
    <AvatarFallback>RA</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>RA</AvatarFallback>
  </Avatar>
  <Avatar size="lg">
    <AvatarFallback>RA</AvatarFallback>
  </Avatar>
</div>
```

### Bertumpuk

```svelte
<script lang="ts">
  import {
    Avatar,
    AvatarFallback,
    AvatarGroup,
    AvatarGroupCount,
  } from "@/components/ui/avatar"
</script>

<AvatarGroup>
  <Avatar>
    <AvatarFallback>RA</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>BS</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>DW</AvatarFallback>
  </Avatar>
  <AvatarGroupCount>+5</AvatarGroupCount>
</AvatarGroup>
```

## Referensi

| Bagian | Properti | Pilihan | Bawaan | Arti |
| --- | --- | --- | --- | --- |
| Avatar | `size` | `"default" \| "sm" \| "lg"` | `default` | Ukuran |

Properti lain diteruskan ke Bits UI: https://bits-ui.com/docs/components/avatar
