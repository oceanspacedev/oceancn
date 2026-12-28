# Direction (React)

Arah baca untuk bahasa seperti Arab dan Ibrani.

Pasang: `npx -y oceancn@latest add direction`

```ts
import { DirectionProvider } from "@/components/ui/direction"
```

## Contoh

```tsx
import { useState } from "react"
import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import { Button } from "@/components/ui/button"
import { DirectionProvider } from "@/components/ui/direction"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function DirectionDemo() {
  const [direction, setDirection] = useState<"ltr" | "rtl">("rtl")

  return (
    <div className="grid w-full max-w-sm gap-6">
      <Button
        variant="secondary"
        className="justify-self-center"
        onClick={() => setDirection(direction === "rtl" ? "ltr" : "rtl")}
      >
        Balik arah
      </Button>
      <DirectionProvider direction={direction}>
        <div dir={direction} className="grid gap-4">
          <Tabs defaultValue="akun">
            <TabsList>
              <TabsTrigger value="akun">الحساب</TabsTrigger>
              <TabsTrigger value="tagihan">الفواتير</TabsTrigger>
            </TabsList>
          </Tabs>
          <InputGroup>
            <InputGroupAddon>
              <MagnifyingGlassIcon />
            </InputGroupAddon>
            <InputGroupInput aria-label="بحث" placeholder="بحث" />
          </InputGroup>
          <Slider aria-label="مستوى الصوت" defaultValue={[30]} />
        </div>
      </DirectionProvider>
    </div>
  )
}
```
