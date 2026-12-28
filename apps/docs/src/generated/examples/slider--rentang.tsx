import { Slider } from "@oceancn/react/slider"

export default function Contoh() {
  return (
    <div className="w-full max-w-sm py-2">
      <Slider defaultValue={[20, 80]} aria-label="Rentang harga" />
    </div>
  )
}
