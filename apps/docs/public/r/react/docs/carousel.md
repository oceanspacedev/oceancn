# Carousel (React)

Deretan konten yang bisa digeser.

Pasang: `npx -y oceancn@latest add carousel`

```ts
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
```

## Contoh

```tsx
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const slides = ["Januari", "Februari", "Maret", "April", "Mei"]

export default function CarouselDemo() {
  return (
    <Carousel className="w-[calc(100%-6rem)] max-w-xs" aria-label="Ringkasan bulanan">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide}>
            <Card>
              <CardContent className="flex aspect-video items-center justify-center">
                <span className="text-2xl font-semibold">{slide}</span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
```
