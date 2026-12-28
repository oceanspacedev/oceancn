import { Card, CardContent } from "@oceancn/react/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@oceancn/react/carousel"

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
