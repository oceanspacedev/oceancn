# Slider (React)

Memilih nilai dalam sebuah rentang.

Pasang: `npx -y oceancn@latest add slider`

```ts
import { Slider } from "@/components/ui/slider"
```

## Contoh

```tsx
import { Slider } from "@/components/ui/slider"

export default function SliderDemo() {
  return (
    <div className="w-full max-w-sm py-2">
      <Slider defaultValue={[60]} aria-label="Volume" />
    </div>
  )
}
```

### Rentang

Dua nilai berarti dua pegangan.

```tsx
import { Slider } from "@/components/ui/slider"

export default function Contoh() {
  return (
    <div className="w-full max-w-sm py-2">
      <Slider defaultValue={[20, 80]} aria-label="Rentang harga" />
    </div>
  )
}
```

### Berjenjang

```tsx
import { Slider } from "@/components/ui/slider"

export default function Contoh() {
  return (
    <div className="w-full max-w-sm py-2">
      <Slider defaultValue={[50]} step={25} aria-label="Kualitas" />
    </div>
  )
}
```

## Referensi

- Keadaan awal: `defaultValue`
- Baca dan ubah dari kode: `value, onValueChange`

Properti lain diteruskan ke Base UI: https://base-ui.com/react/components/slider
