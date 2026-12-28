import { Slider } from "@oceancn/react/slider"

export default function Contoh() {
  return (
    <div className="w-full max-w-sm py-2">
      <Slider defaultValue={[50]} step={25} aria-label="Kualitas" />
    </div>
  )
}
