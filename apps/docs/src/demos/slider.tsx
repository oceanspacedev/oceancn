import { Slider } from "@oceancn/react/slider"

export default function SliderDemo() {
  return (
    <div className="w-full max-w-sm py-2">
      <Slider defaultValue={[60]} aria-label="Volume" />
    </div>
  )
}
