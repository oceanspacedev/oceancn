# Direction (Svelte)

Arah baca untuk bahasa seperti Arab dan Ibrani.

Pasang: `npx -y oceancn@latest add direction`

```ts
import { DirectionProvider } from "@/components/ui/direction"
```

## Contoh

```svelte
<script lang="ts">
  import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon"
  import { Button } from "@/components/ui/button"
  import { DirectionProvider } from "@/components/ui/direction"
  import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
  import { Slider } from "@/components/ui/slider"
  import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

  let direction = $state<"ltr" | "rtl">("rtl")
</script>

<div class="grid w-full max-w-sm gap-6">
  <Button
    variant="secondary"
    class="justify-self-center"
    onclick={() => (direction = direction === "rtl" ? "ltr" : "rtl")}
  >
    Balik arah
  </Button>
  <DirectionProvider direction={direction}>
    <div dir={direction} class="grid gap-4">
      <Tabs value="akun">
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
      <Slider aria-label="مستوى الصوت" value={[30]} />
    </div>
  </DirectionProvider>
</div>
```
