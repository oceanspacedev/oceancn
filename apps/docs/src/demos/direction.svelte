<script lang="ts">
  import MagnifyingGlassIcon from "phosphor-svelte/lib/MagnifyingGlassIcon"
  import { Button } from "@oceancn/svelte/button"
  import { DirectionProvider } from "@oceancn/svelte/direction"
  import { InputGroup, InputGroupAddon, InputGroupInput } from "@oceancn/svelte/input-group"
  import { Slider } from "@oceancn/svelte/slider"
  import { Tabs, TabsList, TabsTrigger } from "@oceancn/svelte/tabs"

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
