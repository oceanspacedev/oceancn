# Kbd (React)

Tombol papan ketik.

Pasang: `npx -y oceancn@latest add kbd`

```ts
import { Kbd, KbdGroup } from "@/components/ui/kbd"
```

## Contoh

```tsx
import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function KbdDemo() {
  return (
    <div className="grid gap-3 text-sm">
      <p>
        Tekan <Kbd>Esc</Kbd> untuk menutup.
      </p>
      <p className="flex items-center gap-2">
        Buka pencarian
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </p>
      <Button variant="secondary">
        Simpan
        <Kbd>⌘S</Kbd>
      </Button>
    </div>
  )
}
```

### Kombinasi

```tsx
import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function Contoh() {
  return (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
  )
}
```
