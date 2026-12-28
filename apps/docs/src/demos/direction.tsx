import { useState } from "react"
import { MagnifyingGlassIcon } from "@phosphor-icons/react"
import { Button } from "@oceancn/react/button"
import { DirectionProvider } from "@oceancn/react/direction"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@oceancn/react/input-group"
import { Slider } from "@oceancn/react/slider"
import { Tabs, TabsList, TabsTrigger } from "@oceancn/react/tabs"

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
