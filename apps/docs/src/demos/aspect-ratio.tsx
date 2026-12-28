import { AspectRatio } from "@oceancn/react/aspect-ratio"

export default function AspectRatioDemo() {
  return (
    <div className="border-border w-full max-w-md overflow-hidden rounded-lg border">
      <AspectRatio ratio={16 / 9}>
        <img src="/ombak.svg" alt="Ilustrasi ombak di laut" className="size-full object-cover" />
      </AspectRatio>
    </div>
  )
}
